/* Shared header, footer and interactions. Pages set <html data-root="../"> etc. */
(function () {
  var S = window.SITE || {};
  var root = document.documentElement.getAttribute("data-root") || "";
  var u = function (p) { return root + p; };

  var icons = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    phone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    pin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9a7.4 7.4 0 0 0 4.3 1.4V7.3a4.3 4.3 0 0 1-3.2-1.5z"/></svg>'
  };

  var nav = [
    ["Home", "index.html"], ["Products", "collections/all.html"], ["About Us", "pages/our-story.html"],
    ["Contact Us", "pages/contact.html"], ["FAQ's", "pages/faqs.html"]
  ];
  var navLinks = nav.map(function (n) { return '<a href="' + u(n[1]) + '">' + n[0] + "</a>"; }).join("");

  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="bar">' +
        '<div style="display:flex;align-items:center;gap:26px">' +
          '<button class="icon-btn menu-toggle" aria-label="Open menu" aria-expanded="false">' + icons.menu + "</button>" +
          '<nav class="desktop-nav" aria-label="Main">' + navLinks + "</nav>" +
        "</div>" +
        '<a class="logo" href="' + u("index.html") + '" aria-label="' + (S.name || "Home") + '"><img src="' + u("assets/img/logo-mark.png") + '" alt="' + (S.name || "") + '" width="50" height="50"></a>' +
        '<div class="header-actions">' +
          '<a class="icon-btn" href="' + u("pages/contact.html") + '" aria-label="Contact">' + icons.mail + "</a>" +
          '<a class="icon-btn" href="' + u("collections/all.html") + '" aria-label="Shop">' + icons.bag + "</a>" +
        "</div>" +
      "</div>";
    var drawer = document.createElement("div");
    drawer.className = "nav-drawer"; drawer.id = "nav-drawer";
    drawer.innerHTML = '<button class="icon-btn close" aria-label="Close menu">' + icons.close + "</button>" + navLinks;
    var scrim = document.createElement("div"); scrim.className = "scrim";
    document.body.appendChild(drawer); document.body.appendChild(scrim);
    var toggle = header.querySelector(".menu-toggle");
    var setOpen = function (open) {
      drawer.classList.toggle("open", open); scrim.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", function () { setOpen(true); });
    drawer.querySelector(".close").addEventListener("click", function () { setOpen(false); });
    scrim.addEventListener("click", function () { setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    var socials = ["instagram", "tiktok"].filter(function (k) { return S.social && S.social[k]; })
      .map(function (k) { return '<a href="' + S.social[k] + '" target="_blank" rel="noopener" aria-label="' + k + '">' + icons[k] + "</a>"; }).join("");
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="wrap"><div class="cols">' +
        "<div>" +
          '<img class="wordmark" src="' + u("assets/img/logo-wordmark-white.png") + '" alt="' + (S.name || "") + '">' +
          "<p>Experience style, quality, and innovation with every Inzio bag. Follow us for updates, new arrivals, and exclusive offers designed to keep your wardrobe inspired.</p>" +
          '<ul class="contact">' +
            "<li>" + icons.mail.replace("<svg", '<svg width="16" height="16"') + '<a href="mailto:' + S.email + '">' + S.email + "</a></li>" +
            "<li>" + icons.phone + '<a href="tel:' + String(S.phone).replace(/\D/g, "") + '">' + S.phone + "</a></li>" +
            "<li>" + icons.pin + "<span>" + S.location + "</span></li>" +
          "</ul>" +
          '<h4 style="margin-top:36px">Stay in touch</h4><p style="margin:0">Subscribe for the latest updates!</p>' +
          '<form class="newsletter" data-form="newsletter"><input type="email" name="email" placeholder="Email" required aria-label="Email"><button class="btn" type="submit">Submit</button></form>' +
          '<p class="form-status" style="color:#fff" aria-live="polite"></p>' +
          (socials ? '<div class="socials">' + socials + "</div>" : "") +
        "</div>" +
        "<div><h4>Menu</h4><ul>" + nav.map(function (n) { return '<li><a href="' + u(n[1]) + '">' + n[0] + "</a></li>"; }).join("") + "</ul></div>" +
        "<div><h4>Our Policies</h4><ul>" +
          '<li><a href="' + u("policies/terms-of-service.html") + '">Terms &amp; Conditions</a></li>' +
          '<li><a href="' + u("policies/privacy-policy.html") + '">Privacy Policy</a></li>' +
          '<li><a href="' + u("policies/shipping-policy.html") + '">Shipping Policy</a></li>' +
          '<li><a href="' + u("policies/refund-policy.html") + '">Return &amp; Refund Policy</a></li>' +
        "</ul></div>" +
      "</div>" +
      '<p class="copyright">&copy; ' + new Date().getFullYear() + " " + S.name + "</p></div>";
  }

  /* Buy buttons: Stripe Payment Link, or email fallback */
  document.querySelectorAll("[data-buy]").forEach(function (el) {
    var handle = el.getAttribute("data-buy");
    var link = S.stripeLinks && S.stripeLinks[handle];
    var title = el.getAttribute("data-title") || handle;
    if (link) {
      el.href = link;
      el.addEventListener("click", function (e) {
        var q = document.querySelector(".qty output");
        if (q && Number(q.value) > 1) { e.preventDefault(); location.href = link + (link.indexOf("?") > -1 ? "&" : "?") + "quantity=" + q.value; }
      });
    } else {
      el.href = "mailto:" + S.email + "?subject=" + encodeURIComponent("Preorder: " + title) +
        "&body=" + encodeURIComponent("Hi, I'd like to preorder " + title + ".\n\nName:\nShipping address:\nQuantity: 1\n");
    }
  });

  /* Quantity stepper */
  document.querySelectorAll(".qty").forEach(function (q) {
    var out = q.querySelector("output");
    q.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var v = Math.max(1, Math.min(10, Number(out.value) + Number(b.dataset.step)));
      out.value = v; out.textContent = v;
    });
  });

  /* Product gallery */
  document.querySelectorAll(".p-gallery").forEach(function (g) {
    var main = g.querySelector(".p-main img");
    g.querySelectorAll(".p-thumbs button").forEach(function (b) {
      b.addEventListener("click", function () {
        main.src = b.querySelector("img").src; main.alt = b.querySelector("img").alt;
        g.querySelectorAll(".p-thumbs button").forEach(function (x) { x.setAttribute("aria-current", "false"); });
        b.setAttribute("aria-current", "true");
      });
    });
  });

  /* Hotspots */
  document.querySelectorAll(".hotspot button").forEach(function (b) {
    b.addEventListener("click", function () {
      var h = b.parentElement, open = !h.classList.contains("open");
      document.querySelectorAll(".hotspot").forEach(function (x) { x.classList.remove("open"); x.querySelector("button").setAttribute("aria-expanded", "false"); });
      h.classList.toggle("open", open); b.setAttribute("aria-expanded", String(open));
    });
  });

  /* Forms: Formspree if configured, else mailto */
  document.querySelectorAll("form[data-form]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = f.nextElementSibling && f.nextElementSibling.classList.contains("form-status") ? f.nextElementSibling : f.querySelector(".form-status");
      var data = new FormData(f); data.append("_form", f.dataset.form);
      if (S.formEndpoint) {
        fetch(S.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then(function (r) {
            if (!r.ok) throw new Error();
            f.reset(); if (status) status.textContent = f.dataset.form === "newsletter" ? "Thanks for subscribing!" : "Thanks! We'll be in touch soon.";
          })
          .catch(function () { if (status) status.textContent = "Something went wrong. Please email " + S.email; });
      } else {
        var body = []; data.forEach(function (v, k) { if (k[0] !== "_") body.push(k + ": " + v); });
        location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(f.dataset.form === "newsletter" ? "Newsletter signup" : "Website enquiry") + "&body=" + encodeURIComponent(body.join("\n"));
      }
    });
  });
})();
