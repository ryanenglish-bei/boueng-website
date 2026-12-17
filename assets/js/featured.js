// Shows three listings from /listings/listings.json on the home page.
(function () {
  var el = document.getElementById("featured");
  if (!el) return;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function url(p) { return /^(https?:)?\//.test(p) ? p : "/listings/" + p; }
  fetch("/listings/listings.json").then(function (r) { return r.json(); }).then(function (d) {
    var items = (Array.isArray(d) ? d : d.listings || []).filter(function (b) { return b.photo; }).slice(0, 3);
    el.innerHTML = items.map(function (b) {
      return '<li><a class="feat" href="' + esc(url(b.pdf)) + '" target="_blank" rel="noopener">' +
        '<img src="' + esc(url(b.photo)) + '" alt="" loading="lazy" width="600" height="400">' +
        '<span class="feat-meta"><span class="tag">' + esc(b.type) + " · " + esc(b.deal) + "</span>" +
        "<strong>" + esc(b.title) + "</strong><span>" + esc(b.city) + (b.size ? " · " + esc(String(b.size).split(" (")[0]) : "") + "</span></span></a></li>";
    }).join("");
  }).catch(function () { el.parentNode.removeChild(el); });
})();
