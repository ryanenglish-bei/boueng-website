// Shared bits for every page: footer year, and the owner/tenant form tabs on /contact/.
(function () {
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  var tabs = document.querySelectorAll(".form-tabs [role=tab]");
  if (!tabs.length) return;
  function show(id) {
    tabs.forEach(function (t) {
      var on = t.id === id;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
  }
  tabs.forEach(function (t) {
    t.addEventListener("click", function () { show(t.id); });
    t.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var next = t.id === "tab-owner" ? "tab-tenant" : "tab-owner";
      show(next); document.getElementById(next).focus();
    });
  });
  var want = new URLSearchParams(location.search).get("for");
  show(want === "tenant" ? "tab-tenant" : "tab-owner");
})();
