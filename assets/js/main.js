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
    var MAX_WEB_URL = 7000;  // webmail compose tolerates far more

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

    // Every target has its own URL ceiling, and one character can
    // percent-encode to nine, so search for the cut point per target rather
    // than estimating it. Truncation is marked so the sender can see it.
    var fit = function (make, message, limit) {
      var url = make(message);
      if (url.length <= limit) { return url; }
      var marker = "\r\n\r\n[Message truncated - please paste the remainder here.]";
      var lo = 0, hi = message.length, fitted = "";
      while (lo <= hi) {
        var mid = Math.floor((lo + hi) / 2);
        var candidate = make(safeSlice(message, mid) + marker);
        if (candidate.length <= limit) { fitted = candidate; lo = mid + 1; }
        else { hi = mid - 1; }
      }
      return fitted || make(marker);
    };

    var mailtoUrl = function (m) {
      return "mailto:" + MAILTO +
        "?subject=" + encodeURIComponent(subjectOf()) +
        "&body=" + encodeURIComponent(bodyOf(m));
    };
    var gmailUrl = function (m) {
      return "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(MAILTO) +
        "&su=" + encodeURIComponent(subjectOf()) +
        "&body=" + encodeURIComponent(bodyOf(m));
    };
    var outlookUrl = function (m) {
      return "https://outlook.office.com/mail/deeplink/compose?to=" + encodeURIComponent(MAILTO) +
        "&subject=" + encodeURIComponent(subjectOf()) +
        "&body=" + encodeURIComponent(bodyOf(m));
    };

    var setHref = function (id, url) {
      var el = document.querySelector(id);
      if (el) { el.setAttribute("href", url); }
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // the form carries novalidate, so trigger the native checks explicitly
      if (typeof form.reportValidity === "function" && !form.reportValidity()) { return; }

      var message = val("message");
      var plain = "To: " + MAILTO + "\r\nSubject: " + subjectOf() + "\r\n\r\n" + bodyOf(message);

      setHref("#send-mailto", fit(mailtoUrl, message, MAX_URL));
      setHref("#send-gmail", fit(gmailUrl, message, MAX_WEB_URL));
      setHref("#send-outlook", fit(outlookUrl, message, MAX_WEB_URL));

      var plainBox = document.querySelector("#send-plain");
      if (plainBox) { plainBox.value = plain; }

      var copyBtn = document.querySelector("#send-copy");
      if (copyBtn && !copyBtn.dataset.wired) {
        copyBtn.dataset.wired = "1";
        copyBtn.addEventListener("click", function () {
          var done = function () {
            copyBtn.textContent = "Copied";
            setTimeout(function () { copyBtn.textContent = "Copy details"; }, 2500);
          };
          var manual = function () {
            // Clipboard API needs a secure context and permission; fall back to
            // selecting the text so the visitor can copy it themselves.
            if (plainBox) {
              plainBox.classList.add("shown");
              plainBox.focus();
              plainBox.select();
            }
            copyBtn.textContent = "Press Ctrl+C";
            setTimeout(function () { copyBtn.textContent = "Copy details"; }, 3000);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(plainBox ? plainBox.value : plain).then(done, manual);
          } else {
            manual();
          }
        });
      }

      var success = document.querySelector(".form-success");
      if (success) {
        success.style.display = "block";
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      // Deliberately not resetting the form, and deliberately not navigating:
      // a mailto that silently does nothing is worse than an explicit choice.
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
