// Turns every <a data-store> into the App Store button once config.js has an address.
(function () {
  var links = document.querySelectorAll("a[data-store]");
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    if (typeof APP_STORE_URL === "string" && APP_STORE_URL) {
      a.href = APP_STORE_URL;
      a.removeAttribute("aria-disabled");
      a.textContent = a.getAttribute("data-store");
    }
  }
  // Korean browsers also get the Toss mini-app (Toss users are Korean); others never see it.
  // On daily pages play.js replaces #dw-play's children, so the button goes right after #dw-play.
  if (typeof TOSS_URL === "string" && TOSS_URL && /^ko\b/i.test(navigator.language || "")) {
    var t = document.createElement("a");
    t.className = "btn";
    t.href = TOSS_URL;
    t.textContent = "토스에서 바로 하기";
    var play = document.getElementById("dw-play");
    if (play) {
      var p = document.createElement("p");
      p.appendChild(t);
      play.parentNode.insertBefore(p, play.nextSibling);
    } else if (links.length) {
      var a0 = links[0];
      a0.parentNode.insertBefore(t, a0.nextSibling);
      a0.parentNode.insertBefore(document.createTextNode(" "), t);
    }
  }
})();
