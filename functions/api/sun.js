// Cloudflare Pages Function: GET /api/sun?lat=45.78&lon=-108.5
// Looks up monthly solar radiation (kWh/m2/day, the same number as peak sun hours) for a point,
// from the US National Laboratory of the Rockies (NLR) PVWatts v8 service.
// The API key lives in the NLR_API_KEY secret (Cloudflare: Settings > Variables and Secrets). It is never sent to the browser.
// Answers are cached per 0.1 degree square for 30 days, which keeps us far below the free key's hourly limit.

const TTL = 60 * 60 * 24 * 30;

function reply(obj, status, extra) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: Object.assign({ 'content-type': 'application/json; charset=utf-8' }, extra || {})
  });
}

async function pvwatts(key, lat, lon, tilt, azimuth, intl) {
  const q = new URLSearchParams({
    api_key: key, lat: String(lat), lon: String(lon), system_capacity: '1', module_type: '0',
    losses: '14', array_type: '1', tilt: String(tilt), azimuth: String(azimuth)
  });
  if (intl) q.set('dataset', 'intl');
  const r = await fetch('https://developer.nlr.gov/api/pvwatts/v8.json?' + q.toString(), { headers: { accept: 'application/json' } });
  let d = null;
  try { d = await r.json(); } catch (e) { d = null; }
  const m = d && d.outputs && d.outputs.solrad_monthly;
  return r.ok && Array.isArray(m) && m.length === 12 ? d.outputs : null;
}

export async function onRequestGet(context) {
  const request = context.request, env = context.env || {};
  const u = new URL(request.url);
  const lat = parseFloat(u.searchParams.get('lat')), lon = parseFloat(u.searchParams.get('lon'));
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
    return reply({ ok: false, error: 'bad coordinates' }, 400);
  }
  if (!env.NLR_API_KEY) return reply({ ok: false, error: 'not configured' }, 503);

  const la = Math.round(lat * 10) / 10, lo = Math.round(lon * 10) / 10;
  const tilt = Math.min(90, Math.round(Math.abs(la))), azimuth = la >= 0 ? 180 : 0;
  const cache = typeof caches !== 'undefined' ? caches.default : null;
  const cacheKey = new Request('https://sun-cache.invalid/v1?lat=' + la + '&lon=' + lo + '&tilt=' + tilt);

  if (cache) {
    const hit = await cache.match(cacheKey);
    if (hit) return hit;
  }

  let out = null;
  try {
    out = await pvwatts(env.NLR_API_KEY, la, lo, tilt, azimuth, false);
    if (!out) out = await pvwatts(env.NLR_API_KEY, la, lo, tilt, azimuth, true);
  } catch (e) { out = null; }
  if (!out) return reply({ ok: false, error: 'no data' }, 502);

  const monthly = out.solrad_monthly.map(function (v) { return Math.round(v * 100) / 100; });
  let min = monthly[0], minMonth = 1;
  monthly.forEach(function (v, i) { if (v < min) { min = v; minMonth = i + 1; } });
  const annual = Math.round((Number.isFinite(out.solrad_annual) ? out.solrad_annual : monthly.reduce(function (a, b) { return a + b; }, 0) / 12) * 100) / 100;

  const res = reply(
    { ok: true, monthly: monthly, min: min, minMonth: minMonth, annual: annual, tilt: tilt, azimuth: azimuth, source: 'NLR PVWatts v8' },
    200, { 'cache-control': 'public, max-age=' + TTL }
  );
  if (cache && context.waitUntil) context.waitUntil(cache.put(cacheKey, res.clone()));
  return res;
}
