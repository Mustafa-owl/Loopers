/* © 2026 NorthPoint Tech. All rights reserved.

   The API behind the team page. Every route needs a signed-in team member,
   except signing in itself. A member only ever sees and changes their own
   service; admins see both.

     POST   /api/team/login              { username, password }
     POST   /api/team/logout
     GET    /api/team/me
     POST   /api/team/password           { current, next }

     GET    /api/team/overview           reports, cuts, news, request counts, photos to check
     POST   /api/team/reports/:id        { action: confirm | close | reopen | hide | unhide | note, note }

     GET    /api/team/requests?status=   private requests (active | closed | a status)
     GET    /api/team/requests/:id       one request with its notes
     PATCH  /api/team/requests/:id       { status, visitAt, assignedTo, note }

     POST   /api/team/notices            add a planned cut
     PUT    /api/team/notices/:id
     DELETE /api/team/notices/:id
     POST   /api/team/news               add a headline
     PUT    /api/team/news/:id
     DELETE /api/team/news/:id

     GET    /api/team/news/suggestions?status=   headlines found on the news sites (new | published | dismissed)
     POST   /api/team/news/suggestions/:id       { action: publish | dismiss, service }
     POST   /api/team/news/check                 look at the news sites now (supervisors and admins)
     GET    /api/team/news/sources               admins: the sites it looks at, and how each did
     POST   /api/team/news/sources               admins: add one { name, url, kind, pattern, trusted }
     PATCH  /api/team/news/sources/:id           admins: { active, trusted }
     DELETE /api/team/news/sources/:id           admins
     POST   /api/team/news/auto                  admins: { on } publish the clearest ones without asking

     GET    /api/team/popups?before=   admins: pop-up messages, newest first, and how many phones get alerts
     POST   /api/team/popups           admins: { popup: { kind, title, body, link, from, to, push } }
     POST   /api/team/popups/:id/end   admins: take it down now

     GET    /api/team/generators          generators, the committee's prices, and the cities
     POST   /api/team/generators          electricity team: add one
     PATCH  /api/team/generators/:id      electricity team: change it
     DELETE /api/team/generators/:id      supervisors and admins
     POST   /api/team/generators/:id/link    a new private link for the owner (shown once)
     POST   /api/team/generators/:id/unlink  stop the owner's link working
     POST   /api/team/generators/prices      supervisors and admins: { city, month, price, hours, source }
     DELETE /api/team/generators/prices/:city/:month

     GET    /api/team/sites                     everyone: substations, water plants, pumping stations, reservoirs, offices
     POST   /api/team/sites                     supervisors+: { kind, service, name, note?, spot: { lat, lng } }
     PATCH  /api/team/sites/:id                 supervisors+ of that service: any of the above
     DELETE /api/team/sites/:id                 supervisors+ of that service
     POST   /api/team/sites/import              admins: bring in the real ones mapped on OpenStreetMap
     GET    /api/team/words                     admins: reviewers, their progress, suggested changes
     POST   /api/team/words/reviewers           admins: { name, lang } a native speaker, with a private link (shown once)
     POST   /api/team/words/reviewers/:id/link  admins: a new link (the old one stops)
     POST   /api/team/words/reviewers/:id/end   admins: the link stops working

     GET    /api/team/photos/:id         the photo itself (also pending ones)
     POST   /api/team/photos/:id         { action: approve | reject }

     GET    /api/team/stats?days=        numbers for the dashboard
     GET    /api/team/audit?before=      activity log (supervisors and admins)
     GET    /api/team/export/reports     a spreadsheet (CSV) of reports, ?days=30
     GET    /api/team/export/requests    the same for requests (supervisors and admins)
     GET    /api/team/live               live updates for this team

     GET    /api/team/chats?status=      live chats with residents (active | closed)
     GET    /api/team/chats/:id          one chat with its messages
     POST   /api/team/chats/:id          { action: say | take | close, body }

     GET    /api/team/system             admins: is the site healthy, how fast, which errors
     POST   /api/team/system/errors/clear  admins: start the error list again

     GET    /api/team/users              admins: team accounts
     POST   /api/team/users              admins: add someone (returns a temporary password)
     PATCH  /api/team/users/:id          admins: change name, role, service, or switch off
     GET    /api/team/users/:id          admins: one account, its sessions and recent work
     POST   /api/team/users/:id/reset    admins: new temporary password      { confirm }
     POST   /api/team/users/:id/password admins: a password they chose   { password, mustChange, confirm }
     POST   /api/team/users/:id/signout  admins: end its sessions        { session?, confirm }
     POST   /api/team/users/:id/unlock   admins: clear a pause after wrong passwords
     POST   /api/team/users/:id/remove   admins: remove an account that was never used  { confirm }
     POST   /api/team/signout-everyone   admins: end every session but this one          { confirm }

   { confirm } is the admin's own password, asked again for these.          */
import express from "express";
import {
  loadUser,
  requireUser,
  requireRole,
  serviceFor,
  setSessionCookie,
  clearSessionCookie,
  readCookie,
  COOKIE,
} from "../middleware/auth.js";
import { sameSiteOnly } from "../middleware/security.js";
import { badRequest, notFound, forbidden, intParam } from "../lib/http.js";

export function teamRoutes(s) {
  const r = express.Router();
  r.use((_req, res, next) => {
    res.set("cache-control", "no-store");
    next();
  });
  r.use(sameSiteOnly);
  r.use(loadUser(s.users));

  /* ---------------- signing in ---------------- */

  r.post("/login", async (req, res) => {
    const { token, user, expires } = await s.users.login(req.body, req.who, req.get("user-agent"));
    setSessionCookie(res, token, expires);
    res.json({ ok: true, user, expires });
  });

  r.post("/logout", async (req, res) => {
    if (req.user) await s.audit.log(req.user, "logout");
    await s.users.logout(readCookie(req, COOKIE));
    clearSessionCookie(res);
    res.json({ ok: true });
  });

  r.use(requireUser);

  r.get("/me", async (req, res) => {
    const service = req.user.service || "electricity";
    res.json({ ok: true, user: await s.users.toPublic(req.user), colleagues: await s.users.assignable(service) });
  });

  r.post("/password", async (req, res) => {
    res.json({ ok: true, user: await s.users.changePassword(req.user, req.body) });
  });

  /* ---------------- the day's work ---------------- */

  r.get("/overview", async (req, res) => {
    const service = serviceFor(req);
    res.json({
      ok: true,
      now: Date.now(),
      service,
      reports: await s.reports.listForTeam(service, {
        days: intParam(req.query.days, { min: 1, max: 30, fallback: 7 }),
      }),
      notices: await s.content.teamNotices(service),
      news: await s.content.teamNews(service),
      newsTotal: await s.content.newsCount(service),
      requests: await s.requests.counts(service),
      chats: await s.chats.counts(req.user, service),
      photos: await s.photos.pending(service),
      colleagues: await s.users.assignable(service || req.user.service || "electricity"),
    });
  });

  r.post("/reports/:id", async (req, res) => {
    res.json({ ok: true, report: await s.reports.teamAction(req.user, req.params.id, req.body) });
  });

  r.get("/requests", async (req, res) => {
    const offset = intParam(req.query.offset, { min: 0, max: 100000, fallback: 0 });
    const status = req.query.status || "active";
    res.json({
      ok: true,
      requests: await s.requests.list(serviceFor(req), { status, offset }),
      total: await s.requests.count(serviceFor(req), { status }),
    });
  });

  r.get("/requests/:id", async (req, res) => {
    res.json({ ok: true, request: await s.requests.detail(req.user, req.params.id) });
  });

  r.patch("/requests/:id", async (req, res) => {
    res.json({ ok: true, request: await s.requests.update(req.user, req.params.id, req.body) });
  });

  /* ---------------- planned cuts and news ---------------- */

  r.post("/notices", async (req, res) => {
    res.status(201).json({
      ok: true,
      notice: await s.content.createNotice(req.user, serviceFor(req, { required: true }), req.body.notice || {}),
    });
  });
  r.put("/notices/:id", async (req, res) => {
    res.json({ ok: true, notice: await s.content.updateNotice(req.user, req.params.id, req.body.notice || {}) });
  });
  r.delete("/notices/:id", async (req, res) => {
    await s.content.deleteNotice(req.user, req.params.id);
    res.json({ ok: true });
  });

  // Found on the news sites. These come before /news/:id so "suggestions" isn't taken for an id.
  r.get("/news/suggestions", async (req, res) => {
    const service = req.user.role === "admin" ? serviceFor(req) : req.user.service;
    const offset = intParam(req.query.offset, { min: 0, max: 100000, fallback: 0 });
    res.json({
      ok: true,
      ...(await s.newsfeed.suggestionsPage(req.user, { status: req.query.status, service, offset })),
      auto: await s.newsfeed.autopublish(),
    });
  });
  r.post("/news/suggestions/:id", async (req, res) => {
    res.json({ ok: true, ...(await s.newsfeed.decide(req.user, req.params.id, req.body)) });
  });
  r.post("/news/check", requireRole("supervisor", "admin"), async (req, res, next) => {
    try {
      await s.audit.log(req.user, "news.check");
      res.json({ ok: true, result: await s.newsfeed.run() });
    } catch (err) {
      next(err);
    }
  });
  r.get("/news/sources", requireRole("admin"), async (_req, res) =>
    res.json({ ok: true, sources: await s.newsfeed.sources(), auto: await s.newsfeed.autopublish() }),
  );
  r.post("/news/sources", requireRole("admin"), async (req, res) =>
    res.status(201).json({ ok: true, source: await s.newsfeed.addSource(req.user, req.body.source || {}) }),
  );
  r.patch("/news/sources/:id", requireRole("admin"), async (req, res) =>
    res.json({ ok: true, source: await s.newsfeed.updateSource(req.user, req.params.id, req.body) }),
  );
  r.delete("/news/sources/:id", requireRole("admin"), async (req, res) =>
    res.json({ ok: true, ...(await s.newsfeed.removeSource(req.user, req.params.id)) }),
  );
  r.post("/news/auto", requireRole("admin"), async (req, res) =>
    res.json({ ok: true, ...(await s.newsfeed.setAutopublish(req.user, !!req.body.on)) }),
  );

  /* ---------------- neighbourhood generators ---------------- */
  /* the utilities' own places, for the maps */
  r.get("/sites", async (_req, res) => res.json({ ok: true, sites: await s.sites.list() }));
  r.post("/sites", async (req, res) =>
    res.status(201).json({ ok: true, site: await s.sites.create(req.user, req.body || {}) }),
  );
  r.post("/sites/import", requireRole("admin"), async (req, res) =>
    res.json({ ok: true, ...(await s.sites.importOsm(req.user)) }),
  );
  r.patch("/sites/:id", async (req, res) =>
    res.json({ ok: true, site: await s.sites.update(req.user, req.params.id, req.body || {}) }),
  );
  r.delete("/sites/:id", async (req, res) => {
    await s.sites.remove(req.user, req.params.id);
    res.json({ ok: true });
  });

  r.get("/generators", async (_req, res) => {
    res.json({ ok: true, generators: await s.generators.listTeam(), prices: await s.generators.teamPrices() });
  });
  r.post("/generators", async (req, res) => {
    res.status(201).json({ ok: true, generator: await s.generators.create(req.user, req.body.generator || {}) });
  });
  r.post("/generators/prices", async (req, res) => {
    res.json({
      ok: true,
      official: await s.generators.setOfficial(req.user, req.body || {}),
      prices: await s.generators.teamPrices(),
    });
  });
  r.delete("/generators/prices/:city/:month", async (req, res) => {
    await s.generators.removeOfficial(req.user, req.params.city, req.params.month);
    res.json({ ok: true, prices: await s.generators.teamPrices() });
  });
  r.patch("/generators/:id", async (req, res) => {
    res.json({ ok: true, generator: await s.generators.update(req.user, req.params.id, req.body.generator || {}) });
  });
  r.delete("/generators/:id", async (req, res) => {
    await s.generators.remove(req.user, req.params.id);
    res.json({ ok: true });
  });
  r.post("/generators/:id/link", async (req, res) => {
    res.json({ ok: true, ...(await s.generators.newLink(req.user, req.params.id)) });
  });
  r.post("/generators/:id/unlink", async (req, res) => {
    await s.generators.endLink(req.user, req.params.id);
    res.json({ ok: true });
  });

  /* ---------------- native speakers (admins) ---------------- */
  r.get("/words", requireRole("admin"), async (req, res) =>
    res.json({ ok: true, ...(await s.words.teamView(req.user)) }),
  );
  r.post("/words/reviewers", requireRole("admin"), async (req, res) =>
    res.status(201).json({ ok: true, ...(await s.words.addReviewer(req.user, req.body || {})) }),
  );
  r.post("/words/reviewers/:id/link", requireRole("admin"), async (req, res) =>
    res.json({ ok: true, ...(await s.words.newLink(req.user, Number(req.params.id))) }),
  );
  r.post("/words/reviewers/:id/end", requireRole("admin"), async (req, res) => {
    await s.words.endReviewer(req.user, Number(req.params.id));
    res.json({ ok: true });
  });

  /* ---------------- pop-up messages (admins) ---------------- */
  r.get("/popups", requireRole("admin"), async (req, res) => {
    res.json({
      ok: true,
      ...(await s.popups.list({ before: req.query.before || null })),
      phones: await s.popups.audienceSize(),
      texts: await s.popups.textSize(),
    });
  });
  r.post("/popups", requireRole("admin"), async (req, res, next) => {
    try {
      res.status(201).json({ ok: true, popup: await s.popups.create(req.user, req.body.popup || {}) });
    } catch (err) {
      next(err);
    }
  });
  r.post("/popups/:id/end", requireRole("admin"), async (req, res) => {
    res.json({ ok: true, popup: await s.popups.end(req.user, req.params.id) });
  });

  // the team's older news, 60 at a time
  r.get("/news", async (req, res) => {
    const service = serviceFor(req);
    res.json({
      ok: true,
      ...(await s.content.newsPage({
        service,
        offset: intParam(req.query.offset, { min: 0, max: 100000, fallback: 0 }),
        limit: 60,
      })),
    });
  });

  r.post("/news", async (req, res) => {
    res.status(201).json({
      ok: true,
      item: await s.content.createNews(req.user, serviceFor(req, { required: true }), req.body.item || {}),
    });
  });
  r.put("/news/:id", async (req, res) => {
    res.json({ ok: true, item: await s.content.updateNews(req.user, req.params.id, req.body.item || {}) });
  });
  r.delete("/news/:id", async (req, res) => {
    await s.content.deleteNews(req.user, req.params.id);
    res.json({ ok: true });
  });

  /* ---------------- photos ---------------- */

  async function ownPhoto(req) {
    const photo = await s.photos.get(req.params.id);
    const report = photo && (await s.reports.get(photo.report_id));
    if (!photo || !report) throw notFound();
    if (req.user.role !== "admin" && report.service !== req.user.service) throw forbidden("notYours");
    return { photo, report };
  }

  r.get("/photos/:id", async (req, res) => {
    const { photo } = await ownPhoto(req);
    const image = await s.photos.read(photo);
    if (!image) throw notFound();
    res.set("cache-control", "private, max-age=3600").type("image/jpeg").send(image);
  });

  r.post("/photos/:id", async (req, res) => {
    const { photo, report } = await ownPhoto(req);
    const status = { approve: "approved", reject: "rejected" }[req.body.action];
    if (!status) throw badRequest();
    await s.photos.review(photo, status, req.user);
    await s.audit.log(req.user, "photo." + req.body.action, {
      targetType: "photo",
      targetId: photo.id,
      service: report.service,
      detail: { report: report.id, area: report.area },
    });
    await s.live.publish("reports", { service: report.service, area: report.area, id: report.id });
    await s.live.publish("photos", { service: report.service, id: photo.id }, { teamOnly: true });
    res.json({ ok: true, status });
  });

  /* ---------------- dashboard and log ---------------- */

  r.get("/stats", async (req, res) => {
    res.json({
      ok: true,
      stats: await s.stats.overview(serviceFor(req), intParam(req.query.days, { min: 1, max: 90, fallback: 7 })),
    });
  });

  r.get("/system", requireRole("admin"), async (_req, res) => {
    res.json({ ok: true, system: await s.monitor.summary({ live: s.live.size }) });
  });

  r.post("/system/errors/clear", requireRole("admin"), async (req, res) => {
    const n = await s.monitor.clearErrors();
    await s.audit.log(req.user, "system.clearErrors", { detail: { n } });
    res.json({ ok: true, cleared: n });
  });

  r.get("/audit", requireRole("supervisor", "admin"), async (req, res) => {
    const service = req.user.role === "admin" ? serviceFor(req) : req.user.service;
    res.json({
      ok: true,
      entries: await s.audit.list({
        service,
        before: intParam(req.query.before, { min: 1, fallback: null }),
        limit: 50,
      }),
    });
  });

  /* Spreadsheets for the team's own reporting. Requests hold phone numbers,
     so only supervisors and admins can export them, and it's logged. */
  r.get("/export/:what", async (req, res) => {
    const service = serviceFor(req);
    const days = intParam(req.query.days, { min: 1, max: 180, fallback: 30 });
    const since = Date.now() - days * 24 * 3600e3;
    const cell = (v) => {
      const text = v == null ? "" : String(v);
      // a leading = + - @ would run as a formula in Excel
      const safe = /^[=+\-@]/.test(text) ? "'" + text : text;
      return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
    };
    const iso = (ms) => (ms ? new Date(ms + 3 * 3600e3).toISOString().slice(0, 16).replace("T", " ") : "");
    let head, rows;
    if (req.params.what === "reports") {
      head = [
        "id",
        "service",
        "neighbourhood",
        "problem",
        "people",
        "fine",
        "confirmed",
        "status",
        "started (Erbil)",
        "confirmed at",
        "fixed at",
        "team note",
      ];
      rows = (
        await s.db
          .prepare(
            `SELECT * FROM reports WHERE started_at >= ? ${service ? "AND service = ?" : ""} ORDER BY started_at`,
          )
          .all(...(service ? [since, service] : [since]))
      ).map((r) => [
        r.id,
        r.service,
        r.area,
        r.problem,
        r.people,
        r.fine,
        r.people >= 2 || r.team_confirmed ? "yes" : "no",
        r.status,
        iso(r.started_at),
        iso(r.confirmed_at),
        iso(r.closed_at || r.resolved_at),
        r.team_note,
      ]);
    } else if (req.params.what === "requests") {
      if (req.user.role === "staff") throw forbidden("supervisorOnly");
      head = [
        "reference",
        "service",
        "neighbourhood",
        "problem",
        "scope",
        "name",
        "phone",
        "landmark",
        "account or meter",
        "status",
        "sent (Erbil)",
        "first reply",
        "visit",
        "closed",
      ];
      rows = (
        await s.db
          .prepare(
            `SELECT * FROM requests WHERE created_at >= ? ${service ? "AND service = ?" : ""} ORDER BY created_at`,
          )
          .all(...(service ? [since, service] : [since]))
      ).map((q) => [
        q.ref,
        q.service,
        q.area,
        q.problem,
        q.scope,
        q.name,
        q.phone,
        q.place,
        q.meter,
        q.status,
        iso(q.created_at),
        iso(q.first_response_at),
        iso(q.visit_at),
        iso(q.closed_at),
      ]);
      await s.audit.log(req.user, "export.requests", { service, detail: { days, rows: rows.length } });
    } else {
      throw notFound();
    }
    const csv = "\ufeff" + [head, ...rows].map((r) => r.map(cell).join(",")).join("\r\n");
    const name = `erbil-utilities-${req.params.what}-${new Date().toISOString().slice(0, 10)}.csv`;
    res
      .set({ "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="${name}"` })
      .send(csv);
  });

  r.get("/live", async (req, res) => {
    await s.live.connect(req, res, { service: req.user.service, all: req.user.role === "admin", userId: req.user.id });
  });

  /* ---------------- live chats ---------------- */

  r.get("/chats", async (req, res) => {
    const offset = intParam(req.query.offset, { min: 0, max: 100000, fallback: 0 });
    res.json({
      ok: true,
      chats: await s.chats.list(req.user, { status: req.query.status, service: serviceFor(req), offset }),
      total: await s.chats.count(req.user, { status: req.query.status, service: serviceFor(req) }),
    });
  });

  r.get("/chats/:id", async (req, res) => res.json({ ok: true, chat: await s.chats.open(req.user, req.params.id) }));

  r.post("/chats/:id", async (req, res) => {
    const { action, body } = req.body;
    const chat =
      action === "say"
        ? await s.chats.teamSays(req.user, req.params.id, body)
        : action === "take"
          ? await s.chats.take(req.user, req.params.id)
          : action === "close"
            ? await s.chats.close(req.user, req.params.id)
            : null;
    if (!chat) return res.status(400).json({ ok: false, reason: "badAction" });
    res.json({ ok: true, chat });
  });

  /* ---------------- accounts ---------------- */

  r.get("/users", requireRole("admin"), async (_req, res) => res.json({ ok: true, users: await s.users.list() }));

  r.post("/users", requireRole("admin"), async (req, res) => {
    res.status(201).json({ ok: true, ...(await s.users.create(req.user, req.body)) });
  });

  r.patch("/users/:id", requireRole("admin"), async (req, res) => {
    res.json({ ok: true, user: await s.users.update(req.user, req.params.id, req.body) });
  });

  r.get("/users/:id", requireRole("admin"), async (req, res) => {
    const detail = await s.users.detail(req.user, req.params.id);
    const activity = await s.audit.list({ userId: detail.user.id, limit: 15 });
    res.json({ ok: true, ...detail, activity });
  });

  r.post("/users/:id/reset", requireRole("admin"), async (req, res) => {
    res.json({ ok: true, ...(await s.users.resetPassword(req.user, req.params.id, req.body)) });
  });

  r.post("/users/:id/password", requireRole("admin"), async (req, res) => {
    res.json({ ok: true, user: await s.users.setPassword(req.user, req.params.id, req.body) });
  });

  r.post("/users/:id/signout", requireRole("admin"), async (req, res) => {
    res.json({ ok: true, ...(await s.users.endSession(req.user, req.params.id, req.body.session ?? null, req.body)) });
  });

  r.post("/users/:id/unlock", requireRole("admin"), async (req, res) => {
    res.json({ ok: true, user: await s.users.unlock(req.user, req.params.id) });
  });

  r.post("/users/:id/remove", requireRole("admin"), async (req, res) => {
    res.json({ ok: true, ...(await s.users.remove(req.user, req.params.id, req.body)) });
  });

  r.post("/signout-everyone", requireRole("admin"), async (req, res) => {
    res.json({ ok: true, ...(await s.users.signOutEveryone(req.user, req.body)) });
  });

  return r;
}
