/*
 * Replaces Shopify's checkout, forms and search results.
 * Settings (payment links, form endpoint, account link) live in config.js.
 */
(function () {
  var S = window.SITE || {};
  var root = document.documentElement.getAttribute("data-root") || "";

  /* Shopify variant id -> product handle (from the Shopify export) */
  var VARIANTS = {
    "51066636534072": { handle: "the-inzio-in-black", title: "The Inizio In Black" },
    "51066635747640": { handle: "the-inzio-in-red", title: "The Inizio In Griege" }
  };

  function preorder(form) {
    var idInput = form.querySelector('[name="id"]');
    var v = VARIANTS[idInput && idInput.value] || {};
    var link = S.stripeLinks && S.stripeLinks[v.handle];
    if (link) {
      location.href = link;
      return;
    }
    var qtyInput = document.querySelector('input[name="quantity"]');
    var qty = qtyInput ? qtyInput.value : 1;
    location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent("Preorder: " + (v.title || "Inizio bag")) +
      "&body=" + encodeURIComponent("Hi, I'd like to preorder " + (v.title || "an Inizio bag") + ".\n\nQuantity: " + qty + "\nName:\nShipping address:\n");
  }

  /* Run before the theme's own (Shopify cart) handlers */
  document.addEventListener("submit", function (e) {
    var f = e.target;
    if (f.matches && f.matches("form[data-static-buy]")) {
      e.preventDefault(); e.stopImmediatePropagation();
      preorder(f);
    } else if (f.matches && f.matches("form[data-static-form]")) {
      e.preventDefault(); e.stopImmediatePropagation();
      sendForm(f);
    }
  }, true);
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("form[data-static-buy] [type=submit], form[data-static-buy] button[name=add]");
    if (b) {
      e.preventDefault(); e.stopImmediatePropagation();
      preorder(b.form || b.closest("form"));
    }
  }, true);

  function status(f, msg, ok) {
    var el = f.querySelector(".static-form-status");
    if (!el) {
      el = document.createElement("h2");
      el.className = "form-status form-status-list form__message static-form-status";
      el.setAttribute("tabindex", "-1");
      f.insertBefore(el, f.firstChild);
    }
    el.innerHTML = (ok ? '<span class="svg-wrapper"><svg class="icon icon-success" viewBox="0 0 13 13"><path fill="#428445" stroke="#fff" stroke-width=".7" d="M6.5 12.35C9.73 12.35 12.35 9.73 12.35 6.5S9.73.65 6.5.65.65 3.27.65 6.5 3.27 12.35 6.5 12.35Z"/><path fill="#fff" stroke="#428445" stroke-width=".1" d="M5.53 8.66 3.06 6.2l.57-.57 1.9 1.89 3.84-3.84.57.57-4.41 4.41Z"/></svg></span>' : "") + msg;
    el.focus();
  }

  function sendForm(f) {
    var type = f.getAttribute("data-static-form");
    var data = new FormData(f);
    ["form_type", "utf8", "contact[tags]"].forEach(function (k) { data.delete(k); });
    var okMsg = type === "newsletter" ? "Thanks for subscribing" : "Thanks for contacting us. We'll get back to you as soon as possible.";
    if (S.formEndpoint) {
      data.append("_subject", type === "newsletter" ? "Newsletter signup" : "Website enquiry");
      fetch(S.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (r) { if (!r.ok) throw 0; f.reset(); status(f, okMsg, true); })
        .catch(function () { status(f, "Something went wrong. Please email " + S.email, false); });
      return;
    }
    var lines = [];
    data.forEach(function (v, k) { if (v) lines.push(k.replace(/^contact\[|\]$/g, "") + ": " + v); });
    location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(type === "newsletter" ? "Newsletter signup" : "Website enquiry") +
      "&body=" + encodeURIComponent(lines.join("\n"));
  }

  /* Account page: Stripe customer portal link if configured */
  if (S.accountUrl) {
    document.querySelectorAll("[data-account-portal]").forEach(function (el) {
      el.hidden = false;
      if (el.tagName === "A") el.href = S.accountUrl;
    });
  }

  /* Search results page */
  var grid = document.querySelector(".template-search #product-grid");
  if (grid && window.__searchMatches) {
    var q = new URLSearchParams(location.search).get("q") || "";
    document.querySelectorAll('input[name="q"]').forEach(function (i) { i.value = q; });
    var items = grid.querySelectorAll("li.grid__item");
    var shown = 0;
    items.forEach(function (li) {
      var title = (li.querySelector(".card__heading") || li).textContent.trim();
      var hit = q && window.__searchMatches({ title: title, text: "inzio leather handbag bag nappa cowhide preorder" }, q);
      li.style.display = hit ? "" : "none";
      if (hit) shown++;
    });
    var header = document.querySelector(".template-search__header");
    var msg = document.querySelector(".template-search__header p[role=status]");
    if (!msg && header) { msg = document.createElement("p"); msg.setAttribute("role", "status"); header.appendChild(msg); }
    if (!q) {
      msg.textContent = "";
      grid.style.display = "none";
    } else if (!shown) {
      document.querySelector(".template-search").classList.add("template-search--empty");
      msg.textContent = "No results found for “" + q + "”. Check the spelling or use a different word or phrase.";
      grid.style.display = "none";
    } else {
      msg.textContent = shown + (shown === 1 ? " result" : " results") + " found for “" + q + "”";
    }
  }

  /* Social links from config (Shopify had them as "#") */
  document.querySelectorAll(".list-social__link").forEach(function (a) {
    var label = (a.textContent || "").toLowerCase();
    var key = /instagram/.test(label) ? "instagram" : /tiktok/.test(label) ? "tiktok" : null;
    if (key && S.social && S.social[key]) { a.href = S.social[key]; a.target = "_blank"; a.rel = "noopener"; }
  });
})();
