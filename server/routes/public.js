/* © 2026 NorthPoint Tech. All rights reserved.

   The API residents' phones talk to. No accounts.

     GET  /api/state                 reports, planned cuts and team news
     GET  /api/mine                  what this phone sent or tapped
     POST /api/reports               send a report (or join one already open)
     POST /api/reports/:id/photos    add a photo (JPEG body, up to 1.5 MB)
     POST /api/votes                 "Me too" / "Fine here" (tap again to undo)
     POST /api/requests              a private request for one or a few houses
     GET  /api/requests/:ref?phone=  check on a private request (last 4 digits)
     GET  /api/areas/:slug/history   the last 7 days in one neighbourhood
     GET  /api/areas/:slug/months    the last 6 months there, with the city average
     GET  /api/cuts.ics              planned cuts as a calendar (?area= &service= &lang=)
     GET  /api/cuts/:id.ics          one planned cut
     GET  /api/news?offset=          older team news, 30 at a time
     GET  /api/summary?month=        one month in the whole city
     GET  /api/sms/info              whether text / WhatsApp alerts are on, and which
     POST /api/sms/start             { phone, channel, areas, services, lang } texts a code
     POST /api/sms/confirm           { phone, code } turns the alerts on
     POST /api/sms/stop              { key } from the link in every message
     POST /api/generators/mine       { key } the owner's own generator, from their private link
     POST /api/generators/update     { key, status, hours, price, note } the owner says what it's doing
     POST /api/generators/check      { id, said: on | off } a neighbour says whether it's on at their place
     POST /api/words/mine            { link } a native speaker's language and what they've checked
     POST /api/words/review          { link, item: { key, verdict: ok | change, suggestion, note, seen, undo } }
     GET  /api/live                  live updates (Server-Sent Events)
     GET  /api/push/key              key for turning on alerts
     POST /api/push/subscribe        alerts for some neighbourhoods
     POST /api/push/unsubscribe
     POST /api/push/status           which areas this phone gets alerts for
     POST /api/errors                a script error on a resident's page
     GET  /api/health                for uptime checks: 200 when fine, 503 and
                                     what's wrong when not                   */
import zlib from "node:zlib";
import express from "express";
import { PHOTO_RULES } from "../services/photos.js";
import { isArea, isService, areaName, covers } from "../lib/places.js";
import { cutsCalendar } from "../lib/ics.js";
import { LANGS } from "../lib/text.js";
import { intParam, tooMany } from "../lib/http.js";

export function publicRoutes(s) {
  const r = express.Router();

  /* The state every page needs, rebuilt at most once a second. A busy
     evening can bring thousands of visitors; they all get the same answer. */
  let cached = null;
  let cachedAt = 0;
  const state = async () => {
    const t = s.now();
    if (!cached || t - cachedAt > 1000 || t < cachedAt) {
      cached = {
        ok: true,
        now: t,
        reports: await s.reports.listPublic(),
        notices: await s.content.publicNotices(),
        news: await s.content.publicNews(),
        newsTotal: await s.content.newsCount(),
        popup: await s.popups.current(),
        generators: await s.generators.listPublic(),
        generatorPrices: await s.generators.officialPrices(),
      };
      cachedAt = t;
    }
    return cached;
  };
  // Any change empties the cache straight away
  const forget = () => {
    cached = null;
  };
  /* The same answer as text, and squeezed, made once per rebuild rather
     than once per visitor: after a change every open page asks at once. */
  let body = null;
  const stateBody = async () => {
    const st = await state();
    if (!body || body.of !== st) {
      const json = JSON.stringify(st);
      body = { of: st, json, gzip: zlib.gzipSync(json) };
    }
    return body;
  };
  s.onChange(forget);

  // Older team news, a page at a time: /api/news?offset=30
  r.get("/news", async (req, res) => {
    res.set("cache-control", "no-store").json({
      ok: true,
      ...(await s.content.newsPage({
        offset: intParam(req.query.offset, { min: 0, max: 100000, fallback: 0 }),
        limit: 30,
      })),
    });
  });

  /* Planned cuts for a calendar: /api/cuts.ics?area=ankawa&service=water&lang=ckb
     (both filters optional), or one cut: /api/cuts/<id>.ics. Phones that
     subscribe to the first ask again every hour. */
  const calLang = (req) => (LANGS.includes(req.query.lang) ? req.query.lang : "en");
  r.get("/cuts.ics", async (req, res) => {
    const area = isArea(req.query.area) ? req.query.area : null;
    const service = isService(req.query.service) ? req.query.service : null;
    const lang = calLang(req);
    const list = await (
      await s.content.publicNotices()
    ).filter((n) => (!service || n.service === service) && (!area || covers(n.areas, area)));
    const name = "Erbil Utilities – " + (area ? areaName(area, lang) : "Erbil");
    res
      .set("content-type", "text/calendar; charset=utf-8")
      .set("cache-control", "public, max-age=900")
      .set("content-disposition", `inline; filename="planned-cuts${area ? "-" + area : ""}.ics"`)
      .send(
        cutsCalendar(list, {
          lang,
          name,
          url: s.publicUrl ? s.publicUrl + (area ? "/area.html?a=" + area : "/") : null,
          now: s.now(),
        }),
      );
  });
  r.get("/cuts/:id.ics", async (req, res) => {
    const n = await (await s.content.publicNotices()).find((x) => x.id === req.params.id);
    if (!n) return res.status(404).json({ ok: false, reason: "notFound" });
    const lang = calLang(req);
    res
      .set("content-type", "text/calendar; charset=utf-8")
      .set("content-disposition", `attachment; filename="planned-cut-${n.id}.ics"`)
      .send(cutsCalendar([n], { lang, name: "Erbil Utilities", now: s.now() }));
  });

  r.get("/state", async (req, res) => {
    const b = await stateBody();
    res.set({
      "cache-control": "no-store",
      "content-type": "application/json; charset=utf-8",
      vary: "Accept-Encoding",
    });
    // with content-encoding set, the compression middleware leaves it alone
    if (/\bgzip\b/.test(req.get("accept-encoding") || "")) res.set("content-encoding", "gzip").send(b.gzip);
    else res.send(b.json);
  });

  r.get("/mine", async (req, res) => {
    res.json({ ok: true, ...(await s.reports.mine(req.who.device)) });
  });

  r.post("/reports", async (req, res) => {
    // A filled-in hidden field means a bot. Pretend it worked, keep nothing.
    if (req.body.website) return res.json({ ok: true, id: "r_0", merged: false });
    res.json({ ok: true, ...(await s.reports.create(req.body, req.who)) });
  });

  r.post(
    "/reports/:id/photos",
    express.raw({ type: ["image/jpeg"], limit: PHOTO_RULES.maxBytes }),
    async (req, res) => {
      const report = await s.reports.get(req.params.id);
      const photo = await s.photos.add(report, Buffer.isBuffer(req.body) ? req.body : null, req.who);
      await s.live.publish("photos", { service: report.service, id: photo.id }, { teamOnly: true });
      res.status(201).json({ ok: true, photo });
    },
  );

  r.post("/votes", async (req, res) => {
    res.json({ ok: true, ...(await s.reports.vote(req.body, req.who)) });
  });

  r.post("/requests", async (req, res) => {
    if (req.body.website) return res.json({ ok: true, ref: "EU-000000" });
    res.status(201).json({ ok: true, ...(await s.requests.create(req.body, req.who)) });
  });

  r.get("/requests/:ref", async (req, res) => {
    res.json({ ok: true, request: await s.requests.status(req.params.ref, req.query.phone, req.who) });
  });

  r.get("/summary", async (req, res) => {
    res
      .set("cache-control", "public, max-age=300")
      .json({ ok: true, summary: await s.stats.citySummary(String(req.query.month || "")) });
  });
  r.get("/areas/:slug/months", async (req, res) => {
    if (!isArea(req.params.slug)) return res.status(404).json({ ok: false, reason: "notFound" });
    res
      .set("cache-control", "public, max-age=300")
      .json({ ok: true, ...(await s.stats.areaMonths(req.params.slug, 6)) });
  });
  r.get("/areas/:slug/history", async (req, res) => {
    if (!isArea(req.params.slug)) return res.status(404).json({ ok: false, reason: "notFound" });
    res
      .set("cache-control", "public, max-age=60")
      .json({ ok: true, history: await s.stats.areaHistory(req.params.slug, 7) });
  });

  /* ---------------- a generator owner's private link ----------------
     The key travels in the body, never the address, so it isn't kept in
     any log. A wrong key is 404, and tries are counted per address (generously: many phones share one address on mobile networks, and a key is far too long to guess).     */
  const ownerKey = async (req) => {
    const who = "addr:" + req.who.ip;
    if ((await s.limits.count("genkey", who, 3600e3)) >= 300) throw tooMany("wait");
    await s.limits.record("genkey", who);
    return String((req.body && req.body.key) || "").slice(0, 100);
  };
  r.post("/generators/mine", async (req, res) => {
    res.json({ ok: true, ...(await s.generators.forOwner(await ownerKey(req))) });
  });
  r.post("/generators/check", async (req, res) => {
    res.json({ ok: true, ...(await s.generators.check(req.body || {}, req.who)) });
  });
  r.post("/generators/update", async (req, res) => {
    res.json({ ok: true, generator: await s.generators.ownerUpdate(await ownerKey(req), req.body || {}) });
  });

  /* ---------------- native speakers checking the words ----------------
     The reviewer's link key travels in the body, like a generator owner's. */
  const reviewerKey = async (req) => {
    const who = "addr:" + req.who.ip;
    if ((await s.limits.count("wordkey", who, 3600e3)) >= 1200) throw tooMany("wait");
    await s.limits.record("wordkey", who);
    return String((req.body && req.body.link) || "").slice(0, 100);
  };
  r.post("/words/mine", async (req, res) => res.json({ ok: true, ...(await s.words.mine(await reviewerKey(req))) }));
  r.post("/words/review", async (req, res) =>
    res.json({ ok: true, ...(await s.words.review(await reviewerKey(req), (req.body && req.body.item) || {})) }),
  );

  /* ---------------- alerts by text / WhatsApp ---------------- */
  r.get("/sms/info", async (_req, res) => res.json({ ok: true, ...(await s.sms.info()) }));
  r.post("/sms/start", async (req, res, next) => {
    try {
      if (req.body.website) return res.json({ ok: true, sent: true });
      res.json({ ok: true, ...(await s.sms.start(req.body, req.who)) });
    } catch (err) {
      next(err);
    }
  });
  r.post("/sms/confirm", async (req, res, next) => {
    try {
      res.json({ ok: true, ...(await s.sms.confirm(req.body)) });
    } catch (err) {
      next(err);
    }
  });
  r.post("/sms/stop", async (req, res) => res.json({ ok: true, ...(await s.sms.stop(req.body.key)) }));

  r.get("/live", async (req, res) => await s.live.connect(req, res));

  r.get("/push/key", (_req, res) => res.json({ ok: true, key: s.push.publicKey }));

  // A phone subscribes once; 60 an hour from one address leaves room for a shared mobile address
  r.post("/push/subscribe", async (req, res) => {
    if ((await s.limits.count("push:ip", req.who.ip, 3600e3)) >= 60) throw tooMany("wait");
    await s.limits.record("push:ip", req.who.ip);
    const { isNew, ...saved } = await s.push.subscribe(req.body);
    if (isNew) await s.push.welcome(req.body.subscription.endpoint).catch(() => {});
    res.json({ ok: true, ...saved });
  });

  r.post("/push/unsubscribe", async (req, res) => {
    await s.push.unsubscribe(req.body.endpoint);
    res.json({ ok: true });
  });

  r.post("/push/status", async (req, res) => {
    res.json({ ok: true, subscription: await s.push.find(req.body.endpoint) });
  });

  /* Script errors from residents' pages, so the team hears about a broken
     page before a resident has to say so. Only the message, the page and
     the script line are kept; at most 10 an hour from one browser. */
  r.post("/errors", async (req, res) => {
    const b = req.body || {};
    const who = req.who.device;
    if ((await s.limits.count("jserr", who, 3600e3)) >= 10) return res.status(204).end();
    await s.limits.record("jserr", who);
    const page = String(b.page || "").replace(/[?#].*$/, "");
    const at = b.file
      ? `${String(b.file)
          .replace(/^https?:\/\/[^/]+/, "")
          .replace(/\?.*$/, "")}:${Number(b.line) || 0}`
      : "";
    await s.monitor.error("browser", {
      message: b.message,
      place: [page, at].filter(Boolean).join(" "),
      detail: [b.stack, b.agent].filter(Boolean).join("\n"),
    });
    res.status(204).end();
  });

  r.get("/health", async (_req, res) => {
    const h = await s.monitor.health();
    res.status(h.ok ? 200 : 503).json({ ...h, live: s.live.size });
  });

  return r;
}
