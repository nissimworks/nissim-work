(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll("[data-lang-set]");
  var KEY = "nissim-work-lang";

  function apply(lang, remember) {
    var value = lang === "ko" ? "ko" : "en";
    root.setAttribute("data-lang", value);
    root.setAttribute("lang", value);
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-lang-set") === value ? "true" : "false");
    }
    if (remember) {
      try { localStorage.setItem(KEY, value); } catch (e) { }
    }
  }

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function (event) {
      apply(event.currentTarget.getAttribute("data-lang-set"), true);
    });
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { }
  if (saved === "ko" || saved === "en") {
    apply(saved, false);
  }

  var targets = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      for (var j = 0; j < entries.length; j++) {
        if (entries[j].isIntersecting) {
          entries[j].target.classList.add("in");
          observer.unobserve(entries[j].target);
        }
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    for (var k = 0; k < targets.length; k++) {
      observer.observe(targets[k]);
    }
  } else {
    for (var m = 0; m < targets.length; m++) {
      targets[m].classList.add("in");
    }
  }
})();
