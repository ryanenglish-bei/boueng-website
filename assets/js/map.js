// Home-page property map. Satellite imagery: USGS National Map (public domain).
// Each pin is one property (multi-building sites share a pin). A pin turns gold and links
// to its listing card when any id in "listings" appears in /listings/listings.json.
(function () {
  var el = document.getElementById("property-map");
  if (!el || !window.L) return;

  var OFFICE = { name: "Bouldin & English office", ll: [38.56936, -121.30682] }; // 10411 Old Placerville Rd, American Center
  var DOWNTOWN = { name: "Sacramento", ll: [38.5985, -121.4800] }; // label just above downtown
  var PROPS = [
    { name: "American Center Office Park", ll: [38.5682, -121.3069], office: true },
    { name: "8360 Belvedere Ave", ll: [38.5380, -121.3976] },
    { name: "10200 & 10210 Systems Pkwy", ll: [38.5641, -121.3150] },
    { name: "3129 Fite Circle", ll: [38.5734, -121.3247], listings: ["fite-circle"] },
    { name: "11088 Olson Dr", ll: [38.5981, -121.2811] },
    { name: "Fitzgerald Rd", ll: [38.5825, -121.2584], listings: ["fitzgerald-rd"] },
    { name: "11335–11351 Folsom Blvd", ll: [38.6109, -121.2590] },
    { name: "3110 Gold Canal Dr", ll: [38.5926, -121.2687] },
    { name: "11200 & 11220 Pyrites Way", ll: [38.6170, -121.2618], listings: ["pyrites-way"] },
    { name: "2200 Sunrise Blvd", ll: [38.6231, -121.2668], listings: ["sunrise-blvd"] },
    { name: "170 & 180 Blue Ravine Rd", ll: [38.6553, -121.1743] },
    { name: "2520 Douglas Blvd", ll: [38.7441, -121.2395], listings: ["douglas-blvd"] },
    { name: "1624 Santa Clara Dr", ll: [38.7420, -121.2626], listings: ["santa-clara-dr"] },
    { name: "4420 Granite Dr", ll: [38.7978, -121.2156] },
    { name: "Orange Grove Ave", ll: [38.6492, -121.3836], listings: ["orange-grove"] },
    { name: "4212 Roseville Rd", ll: [38.6421, -121.4010] },
    { name: "2400 Port St", ll: [38.5731, -121.5419] },
    { name: "6613 Laguna Park Dr", ll: [38.4197, -121.4271] },
    { name: "22–26 Harter Ave", ll: [38.6852, -121.7609], edge: true }
  ];
  var TOWNS = [
    ["Rancho Cordova", 38.5440, -121.2700], ["Folsom", 38.6780, -121.1760], ["Roseville", 38.7600, -121.2880],
    ["Rocklin", 38.8090, -121.2350], ["Elk Grove", 38.4088, -121.3716], ["West Sacramento", 38.5480, -121.5600],
    ["Woodland", 38.6785, -121.7733], ["North Highlands", 38.6650, -121.3770], ["Gold River", 38.6400, -121.2230]
  ];

  var map = L.map(el, { scrollWheelZoom: false, zoomSnap: 0.25, attributionControl: true });
  L.tileLayer("https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 16, attribution: "Imagery: USGS The National Map"
  }).addTo(map);
  map.attributionControl.setPrefix(false);

  // Start centered on our office, framed tight enough to hold every pin except far-out ones
  // (Woodland), mirrored around the office so it stays in the middle. Pan or zoom out for the rest.
  function fit() {
    var dLat = 0, dLng = 0;
    PROPS.forEach(function (p) {
      if (p.edge) return;
      dLat = Math.max(dLat, Math.abs(p.ll[0] - OFFICE.ll[0]));
      dLng = Math.max(dLng, Math.abs(p.ll[1] - OFFICE.ll[1]));
    });
    var b = L.latLngBounds([OFFICE.ll[0] - dLat, OFFICE.ll[1] - dLng], [OFFICE.ll[0] + dLat, OFFICE.ll[1] + dLng]);
    map.setView(OFFICE.ll, map.getBoundsZoom(b, false, L.point(40, 40)) + (el.clientWidth > 700 ? 0.25 : -0.25));
  }
  fit();
  window.addEventListener("resize", function () { clearTimeout(fit.t); fit.t = setTimeout(fit, 150); });

  // Two-finger / ctrl-scroll zoom without hijacking page scroll.
  el.addEventListener("wheel", function (e) {
    if (e.ctrlKey || e.metaKey) { map.scrollWheelZoom.enable(); } else { map.scrollWheelZoom.disable(); }
  }, { passive: true });

  TOWNS.forEach(function (t) {
    L.marker([t[1], t[2]], { interactive: false, keyboard: false,
      icon: L.divIcon({ className: "map-town", html: "<span>" + t[0] + "</span>", iconSize: null })
    }).addTo(map);
  });

  L.marker(DOWNTOWN.ll, { interactive: false, keyboard: false,
    icon: L.divIcon({ className: "map-city", html: "<span>Sacramento</span>", iconSize: null })
  }).addTo(map);

  var pins = PROPS.map(function (p) {
    if (p.office) {
      return { p: p, m: L.marker(OFFICE.ll, { title: OFFICE.name + " · " + p.name, zIndexOffset: 1000, keyboard: false,
        icon: L.divIcon({ className: "map-office", html: '<div class="mk"><img src="/assets/img/monogram-reversed.svg" alt=""></div>', iconSize: null })
      }).addTo(map) };
    }
    return { p: p, m: L.marker(p.ll, { title: p.name, keyboard: false,
      icon: L.divIcon({ className: "map-pin", html: "<i></i>", iconSize: [14, 14] })
    }).addTo(map) };
  });

  fetch("/listings/listings.json").then(function (r) { return r.json(); }).then(function (list) {
    var live = {};
    list.forEach(function (b) { if (b.id) live[b.id] = true; });
    pins.forEach(function (x) {
      var hit = (x.p.listings || []).filter(function (id) { return live[id]; })[0];
      if (!hit) return;
      var href = "/listings/#" + hit;
      x.m.setIcon(L.divIcon({ className: "map-pin is-available",
        html: '<a href="' + href + '" aria-label="' + x.p.name + ': space available, see listing"><i></i></a>', iconSize: [18, 18] }));
      x.m.setZIndexOffset(500);
    });
  }).catch(function () {});
})();
