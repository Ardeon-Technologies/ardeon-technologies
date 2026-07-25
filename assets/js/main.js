(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { links.classList.remove("open"); });
    });
  }

  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i % 4, 3) * 0.08) + "s";
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.closest(".faq-item");
      var a = item.querySelector(".faq-a");
      var open = item.classList.toggle("open");
      a.style.maxHeight = open ? a.scrollHeight + "px" : null;
    });
  });

  var form = document.querySelector("#contact-form");
  if (form) {
    var MAILTO = "info@ardeontechnologies.com";
    var MAX_URL = 1900;

    var val = function (id) {
      var el = form.querySelector("#" + id);
      return el && el.value ? el.value.trim() : "";
    };

    // Cutting a string between the halves of a surrogate pair (any emoji, for
    // example) leaves a lone surrogate, and encodeURIComponent throws on that.
    var safeSlice = function (s, n) {
      var out = s.slice(0, n);
      var last = out.charCodeAt(out.length - 1);
      if (last >= 0xd800 && last <= 0xdbff) { out = out.slice(0, -1); }
      return out;
    };

    var buildHref = function (message) {
      var interest = val("interest");
      var body = [
        "Name: " + val("name"),
        "Work email: " + val("email"),
        "Organisation: " + (val("company") || "-"),
        "Industry: " + (val("industry") || "-"),
        "Area of interest: " + (interest || "-"),
        "",
        "Project details:",
        message
      ].join("\r\n");

      return "mailto:" + MAILTO +
        "?subject=" + encodeURIComponent(interest ? "Website enquiry - " + interest : "Website enquiry") +
        "&body=" + encodeURIComponent(body);
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // the form carries novalidate, so trigger the native checks explicitly
      if (typeof form.reportValidity === "function" && !form.reportValidity()) { return; }

      var message = val("message");
      var href = buildHref(message);

      // Long bodies silently fail in some mail clients, so trim visibly rather
      // than quietly and let the sender paste the rest. One character can
      // percent-encode to nine, so search for the cut point instead of
      // estimating it.
      if (href.length > MAX_URL) {
        var marker = "\r\n\r\n[Message truncated - please paste the remainder here.]";
        var lo = 0, hi = message.length, fitted = "";
        while (lo <= hi) {
          var mid = Math.floor((lo + hi) / 2);
          var candidate = buildHref(safeSlice(message, mid) + marker);
          if (candidate.length <= MAX_URL) { fitted = candidate; lo = mid + 1; }
          else { hi = mid - 1; }
        }
        href = fitted || buildHref(marker);
      }

      var success = document.querySelector(".form-success");
      if (success) {
        success.style.display = "block";
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      // Deliberately not resetting the form: if no mail client is configured
      // nothing visible happens, and wiping the fields would lose the message.
      window.location.href = href;
    });
  }

  var path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    var href = a.getAttribute("href");
    if (href === path || (path === "" && href === "index.html")) {
      a.classList.add("active");
    }
  });

  var y = document.querySelector("#year");
  if (y) { y.textContent = new Date().getFullYear(); }
})();
