// Renders listing cards from /listings/listings.json.
// To add a listing: put the PDF in listings/pdfs/, a photo in listings/photos/, and add an entry to listings.json.
// Give each entry a short "id": the home-page map turns a property's pin gold when its id is listed (see assets/js/map.js).
(function () {
  var CONTACTS = {
    "Blake Bouldin": "blake.bouldin@boueng.com",
    "Ryan English": "renglish@boueng.com",
    "Bill Bouldin": "bbouldin@boueng.com",
    "Glenn English": "genglish@boueng.com"
  };
  var list = document.getElementById("listings");
  var count = document.getElementById("count");
  var buttons = document.querySelectorAll(".filters button");
  var items = [];

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var icon = {
    view: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 3h7v7M10 14 21 3M21 14v7H3V3h7"/></svg>',
    dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16"/></svg>'
  };

  function card(b) {
    var facts = [["Size", b.size], ["Rate", b.rate], ["Submarket", b.submarket]]
      .filter(function (f) { return f[1]; })
      .map(function (f) { return "<dt>" + f[0] + "</dt><dd>" + esc(f[1]) + "</dd>"; }).join("");
    var email = CONTACTS[b.contact];
    var subject = encodeURIComponent("Brochure: " + b.title);
    var contact = b.contact
      ? 'Contact <a href="' + (email ? "mailto:" + email + "?subject=" + subject : "tel:+19163618000") + '">' + esc(b.contact) + "</a> · (916) 361-8000"
      : 'Call <a href="tel:+19163618000">(916) 361-8000</a>';
    var photo = b.photo
      ? '<a class="card-photo" href="' + esc(b.pdf) + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">' +
          '<img src="' + esc(b.photo) + '" alt="" loading="lazy" width="600" height="400"></a>'
      : "";
    return '<li class="card"' + (b.id ? ' id="' + esc(b.id) + '"' : "") + ' data-type="' + esc(b.type) + '">' + photo +
      '<div class="card-top"><span class="tag">' + esc(b.type) + '</span><span class="deal">' + esc(b.deal) + "</span></div>" +
      '<div class="card-body">' +
        "<div><h2>" + esc(b.title) + '</h2><p class="addr">' + esc(b.address) + "<br>" + esc(b.city) + "</p></div>" +
        (facts ? '<dl class="facts">' + facts + "</dl>" : "") +
        '<div class="actions">' +
          '<a class="btn btn-primary" href="' + esc(b.pdf) + '" target="_blank" rel="noopener">' + icon.view + "View brochure</a>" +
          '<a class="btn btn-ghost" href="' + esc(b.pdf) + '" download aria-label="Download ' + esc(b.title) + ' brochure (PDF)">' + icon.dl + "PDF</a>" +
        "</div>" +
      "</div>" +
      '<div class="card-foot">' + contact + "</div>" +
    "</li>";
  }

  function render(type) {
    var shown = items.filter(function (b) { return type === "all" || b.type === type; });
    list.innerHTML = shown.map(card).join("");
    count.textContent = shown.length + (shown.length === 1 ? " listing" : " listings");
    if (!shown.length) list.innerHTML = '<li class="empty">Nothing listed in this category right now. Call (916) 361-8000 and ask what\'s coming up.</li>';
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      render(btn.dataset.type);
    });
  });

  fetch("/listings/listings.json")
    .then(function (r) { return r.json(); })
    .then(function (data) {
      items = data; render("all");
      // Arriving from a map pin (/listings/#id): scroll to that card and mark it.
      var hit = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (hit) { hit.classList.add("is-target"); hit.scrollIntoView({ block: "start" }); }
    })
    .catch(function () {
      list.innerHTML = '<li class="empty">Brochures could not load. Call (916) 361-8000 and we\'ll send them over.</li>';
    });
})();
