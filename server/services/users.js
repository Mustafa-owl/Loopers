/* © 2026 NorthPoint Tech. All rights reserved.

   Team accounts and signing in.

   Roles
     staff       works on their own service: confirms and closes reports,
                 handles private requests, posts planned cuts and news,
                 approves photos
     supervisor  everything staff can do, plus hiding fake reports,
                 deleting anyone's cuts or news, and reading the activity log
                 for their service
     admin       both services, team accounts, and the full activity log

   Sessions: the browser gets a random token in an httpOnly cookie; we keep
   only its SHA-256. A session ends after SESSION_HOURS, after 2 hours
   without use, on sign-out, or when the account is changed or disabled.

   After 5 wrong passwords an account waits 15 minutes; one internet
   address gets 20 tries per 15 minutes across all accounts.

   Admin tools that touch someone else's access (a new password, ending
   their sessions, removing an account, signing everyone out) ask the admin
   for their own password again first, so a laptop left signed in can't be
   used to take over the other accounts. Nobody can read a password: only a
   scrambled hash is kept, so an admin can replace one but never see it.   */
import { hashPassword, verifyPassword, randomToken, sha256, readablePassword, DUMMY_HASH } from "../lib/crypto.js";
import { clip } from "../lib/text.js";
import { isService } from "../lib/places.js";
import { HttpError, badRequest, notFound, forbidden, tooMany } from "../lib/http.js";
import { MINUTE, HOUR } from "../lib/time.js";

export const ROLES = ["staff", "supervisor", "admin"];
const LOCK_AFTER = 5;
const LOCK_FOR = 15 * MINUTE;
const IP_TRIES = 20;
const IDLE_LIMIT = 2 * HOUR;
const MIN_PASSWORD = 10;
const CONFIRM_TRIES = 5; // wrong "your own password" answers per 15 minutes

export function createUsers({ db, config, limits, audit, now }) {
  const byId = db.prepare("SELECT * FROM users WHERE id = ?");
  const byName = db.prepare("SELECT * FROM users WHERE username = ?");

  const toPublic = (u) =>
    u && {
      id: u.id,
      username: u.username,
      name: u.display_name,
      role: u.role,
      service: u.service,
      active: !!u.active,
      mustChangePassword: !!u.must_change_password,
      lastLoginAt: u.last_login_at,
      createdAt: u.created_at,
    };

  function checkPassword(password) {
    if (typeof password !== "string" || password.length < MIN_PASSWORD) throw badRequest("shortPassword");
    if (password.length > 200) throw badRequest("longPassword");
  }

  function readAccount(input, { partial = false } = {}) {
    const out = {};
    if (!partial || input.username !== undefined) {
      const username = String(input.username || "")
        .trim()
        .toLowerCase();
      if (!/^[a-z0-9._-]{3,32}$/.test(username)) throw badRequest("badUsername");
      out.username = username;
    }
    if (!partial || input.name !== undefined) {
      const name = clip(input.name, 60);
      if (!name) throw badRequest("needName");
      out.display_name = name;
    }
    if (!partial || input.role !== undefined) {
      if (!ROLES.includes(input.role)) throw badRequest("badRole");
      out.role = input.role;
    }
    if (!partial || input.service !== undefined || input.role !== undefined) {
      const role = out.role;
      if (role === "admin") out.service = isService(input.service) ? input.service : null;
      else if (role || input.service !== undefined) {
        if (!isService(input.service)) throw badRequest("needService");
        out.service = input.service;
      }
    }
    return out;
  }

  async function endSessions(userId, exceptId = null) {
    return (await db.prepare("DELETE FROM sessions WHERE user_id = ? AND id IS NOT ?").run(userId, exceptId)).changes;
  }

  // The admin types their own password again before a sensitive change
  async function confirmAdmin(admin, password) {
    if ((await limits.count("confirm:user", String(admin.id), LOCK_FOR)) >= CONFIRM_TRIES) throw tooMany("slowDown");
    const me = await byId.get(admin.id);
    if (!me || !verifyPassword(String(password || ""), me.password_hash)) {
      await limits.record("confirm:user", String(admin.id));
      await audit.log(admin, "admin.confirmFailed", { targetType: "user", targetId: admin.id });
      throw new HttpError(401, "wrongConfirm");
    }
  }

  async function account(id) {
    const u = await byId.get(Number(id));
    if (!u) throw notFound();
    return u;
  }

  // The last active admin can't be removed, switched off or demoted
  async function keepAnAdmin(u) {
    if (u.role !== "admin" || !u.active) return;
    const admins = await db.prepare("SELECT COUNT(*) FROM users WHERE role = 'admin' AND active = 1").pluck().get();
    if (admins <= 1) throw forbidden("lastAdmin");
  }

  // "Chrome on Windows" from a user-agent string; good enough to recognise a device
  function device(ua) {
    ua = String(ua || "");
    const browser = /Edg\//.test(ua)
      ? "Edge"
      : /OPR\//.test(ua)
        ? "Opera"
        : /SamsungBrowser/.test(ua)
          ? "Samsung Internet"
          : /Firefox\//.test(ua)
            ? "Firefox"
            : /Chrome\//.test(ua)
              ? "Chrome"
              : /Safari\//.test(ua)
                ? "Safari"
                : "";
    const os = /iPhone|iPad/.test(ua)
      ? "iPhone or iPad"
      : /Android/.test(ua)
        ? "Android"
        : /Windows/.test(ua)
          ? "Windows"
          : /Mac OS X/.test(ua)
            ? "Mac"
            : /Linux/.test(ua)
              ? "Linux"
              : "";
    return [browser, os].filter(Boolean).join(", ") || null;
  }

  return {
    toPublic,
    count: async () => await db.prepare("SELECT COUNT(*) FROM users").pluck().get(),

    /* ---------------- signing in ---------------- */

    async login({ username, password }, who, userAgent) {
      const t = now();
      if ((await limits.count("login:ip", who.ip, LOCK_FOR)) >= IP_TRIES) throw tooMany("slowDown");
      const name = String(username || "")
        .trim()
        .toLowerCase();
      const u = name ? await byName.get(name) : null;

      // Always do the slow check, so a missing account takes as long as a wrong password
      const ok = verifyPassword(String(password || ""), u ? u.password_hash : DUMMY_HASH) && !!u;

      if (u && u.locked_until && u.locked_until > t)
        throw tooMany("locked", { wait: Math.ceil((u.locked_until - t) / MINUTE) });
      if (!ok || !u.active) {
        await limits.record("login:ip", who.ip);
        if (u) {
          const fails = u.failed_logins + 1;
          await db
            .prepare("UPDATE users SET failed_logins = ?, locked_until = ? WHERE id = ?")
            .run(fails >= LOCK_AFTER ? 0 : fails, fails >= LOCK_AFTER ? t + LOCK_FOR : null, u.id);
          await audit.log(u, fails >= LOCK_AFTER ? "login.locked" : "login.failed", {
            targetType: "user",
            targetId: u.id,
          });
        }
        throw new HttpError(401, "wrong");
      }

      const token = randomToken();
      await db
        .prepare(
          "INSERT INTO sessions (id, user_id, created_at, last_seen_at, expires_at, user_agent) VALUES (?, ?, ?, ?, ?, ?)",
        )
        .run(sha256(token), u.id, t, t, t + config.sessionHours * HOUR, clip(userAgent, 200));
      await db
        .prepare("UPDATE users SET failed_logins = 0, locked_until = NULL, last_login_at = ? WHERE id = ?")
        .run(t, u.id);
      await audit.log(u, "login", { targetType: "user", targetId: u.id });
      return { token, user: toPublic(await byId.get(u.id)), expires: t + config.sessionHours * HOUR };
    },

    // The signed-in user for a cookie token, or null. Also keeps the session warm.
    async fromToken(token) {
      if (!token) return null;
      const id = sha256(token);
      const s = await db.prepare("SELECT * FROM sessions WHERE id = ?").get(id);
      const t = now();
      if (!s || s.expires_at < t || t - s.last_seen_at > IDLE_LIMIT) {
        if (s) await db.prepare("DELETE FROM sessions WHERE id = ?").run(id);
        return null;
      }
      const u = await byId.get(s.user_id);
      if (!u || !u.active) return null;
      if (t - s.last_seen_at > MINUTE) await db.prepare("UPDATE sessions SET last_seen_at = ? WHERE id = ?").run(t, id);
      return { ...u, sessionId: id };
    },

    async logout(token) {
      if (token) await db.prepare("DELETE FROM sessions WHERE id = ?").run(sha256(token));
    },

    async changePassword(user, { current, next }) {
      const u = await byId.get(user.id);
      if (!verifyPassword(String(current || ""), u.password_hash)) throw new HttpError(401, "wrongCurrent");
      checkPassword(next);
      if (next === current) throw badRequest("samePassword");
      await db
        .prepare("UPDATE users SET password_hash = ?, must_change_password = 0, updated_at = ? WHERE id = ?")
        .run(hashPassword(next), now(), u.id);
      await endSessions(u.id, user.sessionId); // sign out every other browser
      await audit.log(user, "password.change", { targetType: "user", targetId: u.id });
      return toPublic(await byId.get(u.id));
    },

    /* ---------------- managing accounts (admins) ---------------- */

    async list() {
      return (await db.prepare("SELECT * FROM users ORDER BY active DESC, role DESC, display_name").all()).map(
        toPublic,
      );
    },

    // People who can be given a private request for this service
    async assignable(service) {
      return (
        await db
          .prepare(
            "SELECT id, display_name FROM users WHERE active = 1 AND (role = 'admin' OR service = ?) ORDER BY display_name",
          )
          .all(service)
      ).map((u) => ({ id: u.id, name: u.display_name }));
    },

    async create(admin, input) {
      const a = readAccount(input);
      if (await byName.get(a.username)) throw new HttpError(409, "usernameTaken");
      const password = readablePassword();
      const t = now();
      const { id } = await db
        .prepare(
          `INSERT INTO users (username, display_name, role, service, password_hash, must_change_password, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, 1, ?, ?) RETURNING id`,
        )
        .get(a.username, a.display_name, a.role, a.service, hashPassword(password), t, t);
      await audit.log(admin, "user.create", {
        targetType: "user",
        targetId: id,
        service: a.service,
        detail: { username: a.username, role: a.role },
      });
      return { user: toPublic(await byId.get(id)), password };
    },

    async update(admin, id, input) {
      const u = await byId.get(Number(id));
      if (!u) throw notFound();
      const merged = { username: u.username, name: u.display_name, role: u.role, service: u.service, ...input };
      const a = readAccount(merged);
      if (a.username !== u.username && (await byName.get(a.username))) throw new HttpError(409, "usernameTaken");
      const active = input.active === undefined ? u.active : input.active ? 1 : 0;
      if (u.id === admin.id && (a.role !== "admin" || !active)) throw forbidden("notYourself");
      if (a.role !== "admin" || !active) await keepAnAdmin(u);
      await db
        .prepare(
          "UPDATE users SET username = ?, display_name = ?, role = ?, service = ?, active = ?, updated_at = ? WHERE id = ?",
        )
        .run(a.username, a.display_name, a.role, a.service, active, now(), u.id);
      // A change of role, service or access takes effect straight away
      if (a.role !== u.role || a.service !== u.service || active !== u.active) await endSessions(u.id);
      await audit.log(admin, "user.update", {
        targetType: "user",
        targetId: u.id,
        service: a.service,
        detail: { username: a.username, role: a.role, service: a.service, active: !!active },
      });
      return toPublic(await byId.get(u.id));
    },

    /* Everything an admin needs to look after one account. Sessions are
       listed by their row number; the stored hash never leaves the server. */
    async detail(admin, id) {
      const u = await account(id);
      const t = now();
      const sessions = (
        await db
          .prepare(
            `SELECT session_no AS n, id, created_at, last_seen_at, expires_at, user_agent FROM sessions
        WHERE user_id = ? AND expires_at > ? AND last_seen_at > ? ORDER BY last_seen_at DESC`,
          )
          .all(u.id, t, t - IDLE_LIMIT)
      ).map((x) => ({
        id: x.n,
        device: device(x.user_agent),
        since: x.created_at,
        lastSeen: x.last_seen_at,
        current: x.id === admin.sessionId,
      }));
      const since = t - 30 * 24 * HOUR;
      const work = {};
      for (const row of await db
        .prepare(
          "SELECT action, COUNT(*) AS n FROM audit_log WHERE user_id = ? AND at > ? AND action LIKE '%.%' GROUP BY action",
        )
        .all(u.id, since)) {
        const kind = row.action.slice(0, row.action.indexOf("."));
        work[kind] = (work[kind] || 0) + row.n;
      }
      return {
        user: toPublic(u),
        locked: u.locked_until && u.locked_until > t ? { until: u.locked_until } : null,
        failedLogins: u.failed_logins,
        sessions,
        work: {
          reports: work.report || 0,
          requests: work.request || 0,
          photos: work.photo || 0,
          notices: work.notice || 0,
          news: work.news || 0,
        },
        canRemove: !u.last_login_at && u.id !== admin.id,
      };
    },

    // A temporary password made up for them, shown to the admin once
    async resetPassword(admin, id, { confirm } = {}) {
      await confirmAdmin(admin, confirm);
      const u = await account(id);
      const password = readablePassword();
      await db
        .prepare(
          "UPDATE users SET password_hash = ?, must_change_password = 1, failed_logins = 0, locked_until = NULL, updated_at = ? WHERE id = ?",
        )
        .run(hashPassword(password), now(), u.id);
      await endSessions(u.id, u.id === admin.id ? admin.sessionId : null);
      await audit.log(admin, "user.resetPassword", {
        targetType: "user",
        targetId: u.id,
        service: u.service,
        detail: { username: u.username },
      });
      return { user: toPublic(await byId.get(u.id)), password };
    },

    /* A password the admin chose, for example one agreed on the phone.
       By default they still have to pick their own at the next sign-in. */
    async setPassword(admin, id, { password, mustChange = true, confirm } = {}) {
      await confirmAdmin(admin, confirm);
      const u = await account(id);
      checkPassword(password);
      const must = u.id === admin.id ? 0 : mustChange === false ? 0 : 1;
      await db
        .prepare(
          "UPDATE users SET password_hash = ?, must_change_password = ?, failed_logins = 0, locked_until = NULL, updated_at = ? WHERE id = ?",
        )
        .run(hashPassword(password), must, now(), u.id);
      await endSessions(u.id, u.id === admin.id ? admin.sessionId : null);
      await audit.log(admin, "user.setPassword", {
        targetType: "user",
        targetId: u.id,
        service: u.service,
        detail: { username: u.username, mustChange: !!must },
      });
      return toPublic(await byId.get(u.id));
    },

    // Sign them out of one browser, or of all of them
    async endSession(admin, id, sessionNo, { confirm } = {}) {
      await confirmAdmin(admin, confirm);
      const u = await account(id);
      let ended;
      if (sessionNo == null) ended = await endSessions(u.id, u.id === admin.id ? admin.sessionId : null);
      else {
        const row = await db
          .prepare("SELECT id FROM sessions WHERE session_no = ? AND user_id = ?")
          .get(Number(sessionNo), u.id);
        if (!row) throw notFound();
        if (row.id === admin.sessionId) throw forbidden("thisBrowser");
        ended = (await db.prepare("DELETE FROM sessions WHERE id = ?").run(row.id)).changes;
      }
      await audit.log(admin, "user.signOut", {
        targetType: "user",
        targetId: u.id,
        service: u.service,
        detail: { username: u.username, sessions: ended },
      });
      return { ended };
    },

    // Let them try again straight away after too many wrong passwords
    async unlock(admin, id) {
      const u = await account(id);
      await db
        .prepare("UPDATE users SET failed_logins = 0, locked_until = NULL, updated_at = ? WHERE id = ?")
        .run(now(), u.id);
      await audit.log(admin, "user.unlock", {
        targetType: "user",
        targetId: u.id,
        service: u.service,
        detail: { username: u.username },
      });
      return toPublic(await byId.get(u.id));
    },

    /* Only an account that has never been used can be removed, for example
       one made with a typo. Anyone who has worked keeps their account
       (switched off), so the activity log still says who did what.       */
    async remove(admin, id, { confirm } = {}) {
      await confirmAdmin(admin, confirm);
      const u = await account(id);
      if (u.id === admin.id) throw forbidden("notYourself");
      if (u.last_login_at) throw forbidden("hasHistory");
      await keepAnAdmin(u);
      await db.prepare("DELETE FROM users WHERE id = ?").run(u.id);
      await audit.log(admin, "user.remove", {
        targetType: "user",
        targetId: u.id,
        service: u.service,
        detail: { username: u.username },
      });
      return { removed: true };
    },

    // For a lost phone or a password that got out: everyone but this browser
    async signOutEveryone(admin, { confirm } = {}) {
      await confirmAdmin(admin, confirm);
      const ended = (await db.prepare("DELETE FROM sessions WHERE id IS NOT ?").run(admin.sessionId)).changes;
      await audit.log(admin, "admin.signOutEveryone", { detail: { sessions: ended } });
      return { ended };
    },

    /* The very first account. Used by `npm run create-admin` and on first
       start when the database has no users. */
    async createFirstAdmin({ username = "admin", name = "Administrator", password = null } = {}) {
      const pass = password || readablePassword();
      if (password) checkPassword(password);
      const t = now();
      await db
        .prepare(
          `INSERT INTO users (username, display_name, role, service, password_hash, must_change_password, created_at, updated_at)
        VALUES (?, ?, 'admin', NULL, ?, ?, ?, ?)`,
        )
        .run(username.toLowerCase(), name, hashPassword(pass), password ? 0 : 1, t, t);
      return pass;
    },

    async pruneSessions() {
      const t = now();
      return (await db.prepare("DELETE FROM sessions WHERE expires_at < ? OR last_seen_at < ?").run(t, t - IDLE_LIMIT))
        .changes;
    },
  };
}
