/* Pan-and-zoom windows for large images.
   Markup: <div class="zp" data-zoom-src="big.webp"><img src="small.webp" alt="..."></div>
   Wheel or the +/- buttons zoom around the pointer, drag (or one finger) pans, pinch zooms,
   double-click zooms in, the reset button goes back to the whole image. The large version
   is loaded the first time the image is zoomed. */
(function () {
  "use strict";
  var MAX = 8;

  function setup(box) {
    var img = box.querySelector("img");
    if (!img) return;
    var big = box.getAttribute("data-zoom-src");
    var s = 1,
      x = 0,
      y = 0,
      loaded = false;
    var pointers = new Map(),
      last = null,
      pinch = null;

    function clamp() {
      var w = box.clientWidth,
        h = box.clientHeight;
      s = Math.min(MAX, Math.max(1, s));
      x = Math.min(0, Math.max(w - w * s, x));
      y = Math.min(0, Math.max(h - h * s, y));
    }
    function apply() {
      clamp();
      img.style.transform = "translate(" + x + "px," + y + "px) scale(" + s + ")";
      box.classList.toggle("zp-zoomed", s > 1.001);
      if (s > 1.5 && big && !loaded) {
        loaded = true;
        var pre = new Image();
        pre.onload = function () {
          img.src = big;
        };
        pre.src = big;
      }
    }
    function zoomAt(f, cx, cy) {
      var ns = Math.min(MAX, Math.max(1, s * f));
      f = ns / s;
      x = cx - (cx - x) * f;
      y = cy - (cy - y) * f;
      s = ns;
      apply();
    }
    function local(e) {
      var r = box.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    }

    box.addEventListener(
      "wheel",
      function (e) {
        e.preventDefault();
        var p = local(e);
        zoomAt(Math.exp(-e.deltaY * 0.0015), p[0], p[1]);
      },
      { passive: false }
    );
    box.addEventListener("dblclick", function (e) {
      var p = local(e);
      zoomAt(2, p[0], p[1]);
    });
    box.addEventListener("pointerdown", function (e) {
      box.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, local(e));
      last = local(e);
      if (pointers.size === 2) {
        var v = Array.from(pointers.values());
        pinch = { d: Math.hypot(v[0][0] - v[1][0], v[0][1] - v[1][1]), s: s };
      }
    });
    box.addEventListener("pointermove", function (e) {
      if (!pointers.has(e.pointerId)) return;
      var p = local(e);
      pointers.set(e.pointerId, p);
      if (pointers.size === 2 && pinch) {
        var v = Array.from(pointers.values());
        var d = Math.hypot(v[0][0] - v[1][0], v[0][1] - v[1][1]);
        zoomAt((pinch.s * d) / pinch.d / s, (v[0][0] + v[1][0]) / 2, (v[0][1] + v[1][1]) / 2);
      } else if (pointers.size === 1 && last) {
        x += p[0] - last[0];
        y += p[1] - last[1];
        apply();
      }
      last = p;
    });
    function up(e) {
      pointers.delete(e.pointerId);
      pinch = null;
      last = pointers.size ? Array.from(pointers.values())[0] : null;
    }
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);

    var bar = document.createElement("div");
    bar.className = "zp-bar";
    [
      [
        "+",
        "Zoom in",
        function () {
          zoomAt(1.6, box.clientWidth / 2, box.clientHeight / 2);
        },
      ],
      [
        "−",
        "Zoom out",
        function () {
          zoomAt(1 / 1.6, box.clientWidth / 2, box.clientHeight / 2);
        },
      ],
      [
        "⟲",
        "Show the whole map",
        function () {
          s = 1;
          x = y = 0;
          apply();
        },
      ],
    ].forEach(function (b) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = b[0];
      btn.title = b[1];
      btn.setAttribute("aria-label", b[1]);
      btn.addEventListener("click", b[2]);
      btn.addEventListener("pointerdown", function (e) {
        e.stopPropagation();
      });
      bar.appendChild(btn);
    });
    box.appendChild(bar);
    window.addEventListener("resize", apply);
    apply();
  }

  document.querySelectorAll(".zp").forEach(setup);
})();
