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
    var MAX_URL = 1900;      // mail clients drop longer mailto: links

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

    var subjectOf = function () {
      var interest = val("interest");
      return interest ? "Website enquiry - " + interest : "Website enquiry";
    };

    var bodyOf = function (message) {
      return [
        "Name: " + val("name"),
        "Work email: " + val("email"),
        "Organisation: " + (val("company") || "-"),
        "Industry: " + (val("industry") || "-"),
        "Area of interest: " + (val("interest") || "-"),
        "",
        "Project details:",
        message
      ].join("\r\n");
    };

    var mailtoUrl = function (m) {
      return "mailto:" + MAILTO +
        "?subject=" + encodeURIComponent(subjectOf()) +
        "&body=" + encodeURIComponent(bodyOf(m));
    };

    // Mail clients drop over-long mailto: links, so cap the URL and truncate
    // the message visibly rather than losing text silently. One character can
    // percent-encode to nine, so search for the cut point instead of guessing.
    var fitMailto = function (message) {
      var url = mailtoUrl(message);
      if (url.length <= MAX_URL) { return url; }
      var marker = "\r\n\r\n[Message truncated - please paste the remainder here.]";
      var lo = 0, hi = message.length, fitted = "";
      while (lo <= hi) {
        var mid = Math.floor((lo + hi) / 2);
        var candidate = mailtoUrl(safeSlice(message, mid) + marker);
        if (candidate.length <= MAX_URL) { fitted = candidate; lo = mid + 1; }
        else { hi = mid - 1; }
      }
      return fitted || mailtoUrl(marker);
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // the form carries novalidate, so trigger the native checks explicitly
      if (typeof form.reportValidity === "function" && !form.reportValidity()) { return; }

      var success = document.querySelector(".form-success");
      if (success) {
        success.style.display = "block";
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      // Not resetting the form: if no mail client is registered the browser
      // ignores this navigation silently, and clearing the fields would throw
      // the message away. The panel shows the address so there is a way through.
      window.location.href = fitMailto(val("message"));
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
