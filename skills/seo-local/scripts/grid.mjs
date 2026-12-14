#!/usr/bin/env node
// Prints the points of a square grid around a location, for Google Maps rank checks.
// Zero dependencies. No API calls.
//
// Usage: node grid.mjs --lat 52.5200 --lng 13.4050 [--size 5] [--km 1] [--zoom <3-21>]
// Output: one JSON object per line: {"row":1,"col":1,"location_coordinate":"52.5380,13.3756,14z"}
//
// --km:   the distance between 2 points, more than 0 and not more than 50.
// --size: the number of points on one side, an odd whole number from 1 to 15.
// --zoom: the Google Maps zoom. Without it, the script uses the distance:
//         15z for 0.5 km or less, 14z for up to 1 km, 13z for up to 3 km, 12z for up to 6 km, else 11z.
//         A zoom that is too close gives "no results" (40102) at many points. See local.md, recipe M1.
//         Tested on 2026-12-04 and 2026-12-05: 15z, 14z, 13z and 12z. 11z is not tested.
// Row 1 is the north row. Column 1 is the west column.

const stop = (m) => { console.error(`Error: ${m}`); process.exit(1); };

const a = {};
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const v = argv[i];
  if (!v.startsWith("--")) stop(`Unexpected argument "${v}". Use the form --name value.`);
  const name = v.slice(2);
  if (name.includes("=")) stop(`Use "--${name.split("=")[0]} value", not "${v}".`);
  if (!["lat", "lng", "size", "km", "zoom"].includes(name)) stop(`Unknown option ${v}. Options: --lat, --lng, --size, --km, --zoom.`);
  if (argv[i + 1] === undefined || /^--[a-z]/.test(argv[i + 1])) stop(`Give a value for ${v}.`);
  a[name] = argv[++i];
}
const num = (v) => (v === undefined || String(v).trim() === "" ? NaN : Number(String(v).trim()));
const lat = num(a.lat), lng = num(a.lng);
const size = a.size === undefined ? 5 : num(a.size);
const km = a.km === undefined ? 1 : num(a.km);

if (!Number.isFinite(lat) || lat < -85 || lat > 85) stop("Give --lat from -85 to 85. Grids near the poles are not supported.");
if (!Number.isFinite(lng) || lng < -180 || lng > 180) stop("Give --lng from -180 to 180.");
if (!Number.isInteger(size) || size < 1 || size > 15 || size % 2 === 0) stop("--size must be an odd whole number from 1 to 15.");
if (!Number.isFinite(km) || km <= 0 || km > 50) stop("--km must be a number more than 0 and not more than 50.");
const autoZoom = km <= 0.5 ? 15 : km <= 1 ? 14 : km <= 3 ? 13 : km <= 6 ? 12 : 11;
const zoom = a.zoom === undefined ? autoZoom : num(a.zoom);
if (!Number.isInteger(zoom) || zoom < 3 || zoom > 21) stop("--zoom must be a whole number from 3 to 21.");
if (zoom > autoZoom + 1) console.error(`Warning: zoom ${zoom}z is close for ${km} km between points. Many points can return no results. The default is ${autoZoom}z.`);

const points = size * size;
const TOKENS = [4000, 15000]; // agent tokens for each grid point, measured on 2026-12-04 (costs.md)
console.error(`Note: ${points} points, so ${points} Maps tasks for each keyword. Reading the results takes approximately ${(points * TOKENS[0]).toLocaleString("en-US")} to ${(points * TOKENS[1]).toLocaleString("en-US")} agent tokens for each keyword. Get the current price (costs.md) and ask the user before you post them.`);

const half = (size - 1) / 2;
const dLat = km / 111.32;                                   // degrees of latitude for 1 step
const dLng = km / (111.32 * Math.cos((lat * Math.PI) / 180)); // degrees of longitude for 1 step at this latitude
const r7 = (x) => Math.round(x * 1e7) / 1e7;                // the API accepts up to 7 decimal digits
const wrap = (x) => ((((x + 180) % 360) + 360) % 360) - 180; // keep the longitude in -180 to 180 at the date line
const extent = half * dLat;
if (Math.abs(lat) + extent > 85) stop("The grid goes past latitude 85. Use a smaller --km or --size.");

for (let row = 0; row < size; row++) {
  for (let col = 0; col < size; col++) {
    const pLat = r7(lat + (half - row) * dLat);
    let pLng = r7(wrap(lng + (col - half) * dLng));
    if (pLng === -180 && lng > 0) pLng = 180;
    if (Object.is(pLng, -0)) pLng = 0;
    console.log(JSON.stringify({ row: row + 1, col: col + 1, location_coordinate: `${pLat},${pLng},${zoom}z` }));
  }
}
