'use strict';

/**
 * Real country outlines for an instructional map that has to show where a
 * particular country is (Topic 8.1, 2026-12-30: an oval over India cannot show
 * the two halves of Pakistan, and the coarse coastline in map-frame.js has no
 * Philippine islands and no Java).
 *
 * The geography is the Natural Earth 110m file the network atlases already ship
 * (assets/vendor/atlas/, public domain). It draws MODERN borders, so a map that
 * uses it says so in its note. A spec opts in with `outlines: 'countries'`, and a
 * highlight then names `countries` instead of drawing its oval; its `zone` still
 * says where the name goes. A map that does not opt in is drawn as before.
 */

const path = require('path');
const { project } = require('./map-frame');

const VENDOR = path.join(__dirname, '..', '..', 'assets', 'vendor', 'atlas');
let cache = null;

function world() {
  if (cache) return cache;
  const topojson = require(path.join(VENDOR, 'topojson-client-3.1.0.min.js'));
  const source = require('fs').readFileSync(path.join(VENDOR, 'world-land-110m.js'), 'utf8');
  const topology = JSON.parse(source.slice(source.indexOf('{'), source.lastIndexOf('}') + 1));
  cache = { topojson, topology };
  return cache;
}

// A ring that crosses the date line jumps from +180 to -180. Unroll it, and draw
// a second copy one world over, so eastern Siberia does not smear across the map.
function ringPath(ring) {
  let shift = 0;
  const points = ring.map(([lon, lat], i) => {
    if (i) {
      const step = lon - ring[i - 1][0];
      if (step > 180) shift -= 360; else if (step < -180) shift += 360;
    }
    return [lon + shift, lat];
  });
  const lons = points.map((p) => p[0]);
  const copies = [0];
  if (Math.max(...lons) > 180) copies.push(-360);
  if (Math.min(...lons) < -180) copies.push(360);
  return copies.map((dx) => points
    .map(([lon, lat], i) => {
      const [x, y] = project(lon + dx, lat);
      return `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
    }).join('') + 'Z').join('');
}

function polygonsPath(polygons) {
  return polygons.map((rings) => rings.map(ringPath).join('')).join('');
}

function landPath() {
  const { topojson, topology } = world();
  const land = topojson.feature(topology, topology.objects.land);
  const geometries = land.type === 'FeatureCollection' ? land.features.map((f) => f.geometry) : [land.geometry];
  return polygonsPath(geometries.flatMap((g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates)));
}

// Several countries become one shape, so modern borders inside it do not show.
// `eastLimit` leaves out any island group that starts east of a longitude.
function countriesPath(names, eastLimit) {
  const { topojson, topology } = world();
  const all = topology.objects.countries.geometries;
  const chosen = names.map((name) => {
    const found = all.find((g) => g.properties.name === name);
    if (!found) throw new Error(`map-countries: no country named "${name}" in the Natural Earth file`);
    return found;
  });
  let polygons = topojson.merge(topology, chosen).coordinates;
  if (eastLimit != null) polygons = polygons.filter((rings) => Math.min(...rings[0].map((p) => p[0])) < eastLimit);
  return polygonsPath(polygons);
}

module.exports = { landPath, countriesPath };
