/*
 * Stands in for the bits of Shopify the theme expects, so the original
 * theme scripts run unchanged on a static host.
 * Loaded first in <head> on every page.
 */
(function () {
  window.Shopify = window.Shopify || {};
  Shopify.designMode = false;
  Shopify.locale = "en";
  Shopify.country = "US";
  Shopify.currency = { active: "USD", rate: "1.0" };
  Shopify.routes = { root: "/" };

  var root = document.documentElement.getAttribute("data-root") || "";

  /* Search index: products and pages the search box can find */
  var INDEX = {
    products: [
      { title: "The Inizio In Griege", url: "products/the-inzio-in-red.html", img: "assets/files/Woman_Bag_greige1-4_copy_1.webp",
        text: "inizio inzio griege grey beige leather handbag bag nappa cowhide preorder" },
      { title: "The Inizio In Black", url: "products/the-inzio-in-black.html", img: "assets/files/Woman_Bag_Black1-3.webp",
        text: "inizio inzio black leather handbag bag nappa cowhide preorder" }
    ],
    pages: [
      { title: "About Us", url: "pages/our-story.html", text: "about our story amicia evergarden brand mission quality" },
      { title: "Contact Us", url: "pages/contact.html", text: "contact email phone message" },
      { title: "FAQs", url: "pages/faqs.html", text: "faq faqs questions warranty care materials returns sizes weight" },
      { title: "Shipping policy", url: "policies/shipping-policy.html", text: "shipping delivery policy" },
      { title: "Refund policy", url: "policies/refund-policy.html", text: "refund return exchange policy" }
    ]
  };
  window.__SEARCH_INDEX = INDEX;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function matches(item, q) {
    var hay = (item.title + " " + item.text).toLowerCase();
    return q.toLowerCase().split(/\s+/).filter(Boolean).every(function (w) { return hay.indexOf(w) > -1; });
  }
  window.__searchMatches = matches;

  /* Same markup Shopify's predictive search returns */
  function renderSuggest(q) {
    var prods = INDEX.products.filter(function (p) { return matches(p, q); });
    var pages = INDEX.pages.filter(function (p) { return matches(p, q); });
    var searchUrl = root + "search.html?q=" + encodeURIComponent(q);
    var groups = "";
    if (prods.length || pages.length) {
      groups += '<div class="predictive-search__result-group"><div><h2 id="predictive-search-queries" class="predictive-search__heading text-body caption-with-letter-spacing">Suggestions</h2>' +
        '<ul id="predictive-search-results-queries-list" class="predictive-search__results-list list-unstyled" role="group" aria-labelledby="predictive-search-queries">' +
        '<li id="predictive-search-option-query-1" class="predictive-search__list-item" role="option" aria-selected="false"><a href="' + searchUrl + '" class="predictive-search__item link link--text" tabindex="-1">' +
        '<div class="predictive-search__item-content predictive-search__item-content--centered"><p class="predictive-search__item-heading predictive-search__item-query-result h5" aria-label="' + esc(q) + '"><mark>' + esc(q) + '</mark></p></div></a></li></ul></div>';
      if (pages.length) {
        groups += '<div><h2 id="predictive-search-pages-desktop" class="predictive-search__heading text-body caption-with-letter-spacing">Pages</h2><ul class="predictive-search__results-list list-unstyled" role="group">' +
          pages.map(function (p, i) {
            return '<li id="predictive-search-option-page-' + (i + 1) + '" class="predictive-search__list-item" role="option" aria-selected="false"><a href="' + root + p.url + '" class="predictive-search__item link link--text" tabindex="-1"><div class="predictive-search__item-content"><p class="predictive-search__item-heading h5">' + esc(p.title) + '</p></div></a></li>';
          }).join("") + "</ul></div>";
      }
      groups += "</div>";
      if (prods.length) {
        groups += '<div class="predictive-search__result-group"><div><h2 id="predictive-search-products" class="predictive-search__heading text-body caption-with-letter-spacing">Products</h2>' +
          '<ul id="predictive-search-results-products-list" class="predictive-search__results-list list-unstyled" role="group" aria-labelledby="predictive-search-products">' +
          prods.map(function (p, i) {
            return '<li id="predictive-search-option-product-' + (i + 1) + '" class="predictive-search__list-item" role="option" aria-selected="false"><a href="' + root + p.url + '" class="predictive-search__item predictive-search__item--link-with-thumbnail link link--text" tabindex="-1">' +
              '<img class="predictive-search__image" src="' + root + p.img + '" alt="' + esc(p.title) + '" width="50" height="50"><div class="predictive-search__item-content predictive-search__item-content--centered"><p class="predictive-search__item-heading h5">' + esc(p.title) + "</p></div></a></li>";
          }).join("") + "</ul></div></div>";
      }
    }
    return '<div id="shopify-section-predictive-search" class="shopify-section"><div id="predictive-search-results" role="listbox">' +
      (groups ? '<div id="predictive-search-results-groups-wrapper" class="predictive-search__results-groups-wrapper">' + groups + "</div>" : "") +
      '<div class="predictive-search__loading-state"><svg xmlns="http://www.w3.org/2000/svg" class="spinner" viewBox="0 0 66 66"><circle stroke-width="6" cx="33" cy="33" r="30" fill="none" class="path"/></svg></div>' +
      '<div id="predictive-search-option-search-keywords" class="predictive-search__search-for-button"><button class="predictive-search__item predictive-search__item--term link link--text h5 animate-arrow" tabindex="-1" role="option" aria-selected="false">' +
      '<span data-predictive-search-search-for-text>Search for “' + esc(q) + '”</span></button></div></div>' +
      '<span class="hidden" data-predictive-search-live-region-count-value>' + (prods.length + pages.length) + " results found for “" + esc(q) + "”</span></div>";
  }

  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  window.fetch = function (input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || "";
    if (/search\/suggest/.test(url)) {
      var q = (url.match(/[?&]q=([^&]*)/) || [])[1] || "";
      q = decodeURIComponent(q.replace(/\+/g, " "));
      return Promise.resolve(new Response(renderSuggest(q), { status: 200, headers: { "Content-Type": "text/html" } }));
    }
    if (/recommendations/.test(url)) {
      var rec = document.querySelector("product-recommendations");
      var html = rec ? rec.outerHTML : "<product-recommendations></product-recommendations>";
      return Promise.resolve(new Response("<div>" + html + "</div>", { status: 200, headers: { "Content-Type": "text/html" } }));
    }
    if (/^\/?(cart|variants|recommendations|localization)\b|\/cart\/|\/cart\.js/.test(url.replace(location.origin, ""))) {
      return Promise.resolve(new Response("{}", { status: 200, headers: { "Content-Type": "application/json" } }));
    }
    return realFetch(input, init);
  };
})();
