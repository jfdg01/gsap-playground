gsap.registerPlugin(
  ScrollTrigger, ScrollToPlugin, Draggable, InertiaPlugin, Flip,
  MotionPathPlugin, Observer, TextPlugin, SplitText, DrawSVGPlugin, MorphSVGPlugin
);

/* 1 · CORE */
const coreBox = "#core-box", coreBox2 = "#core-box2";
document.querySelectorAll("[data-core]").forEach(btn =>
  btn.addEventListener("click", () => {
    gsap.set([coreBox, coreBox2], { clearProps: "all" });
    switch (btn.dataset.core) {
      case "to":
        gsap.to(coreBox, { x: 300, rotation: 360, duration: 1, ease: "power2.inOut" });
        break;
      case "from":
        gsap.from(coreBox, { y: -120, opacity: 0, duration: 0.8, ease: "back.out(2)" });
        break;
      case "timeline":
        gsap.timeline()
          .to(coreBox, { x: 200, duration: 0.5 })
          .to(coreBox2, { x: -200, duration: 0.5 }, "<")
          .to([coreBox, coreBox2], { y: -40, yoyo: true, repeat: 1, duration: 0.3 });
        break;
      case "stagger":
        gsap.from([coreBox, coreBox2], { scale: 0, rotation: 180, duration: 0.6, stagger: 0.2, ease: "back.out(1.7)" });
        break;
    }
  })
);

/* 2 · SCROLLTRIGGER */
gsap.utils.toArray(".st-card").forEach(card =>
  gsap.from(card, {
    scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none reverse" },
    y: 60, opacity: 0, duration: 0.6, ease: "power2.out"
  })
);
gsap.to("#st-bar", {
  width: "100%", ease: "none",
  scrollTrigger: { trigger: "#scrolltrigger", start: "top center", end: "bottom center", scrub: true }
});

/* 3 · SPLITTEXT */
const splitRun = () => {
  const split = SplitText.create("#split-target", { type: "chars" });
  gsap.from(split.chars, {
    y: 40, opacity: 0, rotateX: -90, stagger: 0.03, duration: 0.6, ease: "back.out(1.7)",
    onComplete: () => split.revert()
  });
};
document.getElementById("split-run").addEventListener("click", splitRun);

/* 4 · DRAGGABLE + INERTIA */
Draggable.create("#puck", {
  bounds: "#drag-bounds",
  inertia: true,
  edgeResistance: 0.7,
  onDragStart() { gsap.to(this.target, { scale: 1.1, duration: 0.15 }); },
  onDragEnd() { gsap.to(this.target, { scale: 1, duration: 0.15 }); }
});

/* 5 · FLIP */
const flipGrid = document.getElementById("flip-grid");
document.getElementById("flip-toggle").addEventListener("click", () => {
  const state = Flip.getState(".flip-item");
  flipGrid.classList.toggle("stacked");
  Flip.from(state, { duration: 0.6, ease: "power2.inOut", stagger: 0.05 });
});

/* 6 · MOTIONPATH */
document.getElementById("mp-run").addEventListener("click", () =>
  gsap.fromTo("#rocket",
    { motionPath: { path: "#mp-path", align: "#mp-path", alignOrigin: [0.5, 0.5], start: 0, end: 0 } },
    { motionPath: { path: "#mp-path", align: "#mp-path", alignOrigin: [0.5, 0.5], autoRotate: 90, start: 0, end: 1 },
      duration: 2, ease: "power1.inOut" }
  )
);

/* 7 · SCROLLTO */
document.querySelectorAll("[data-scrollto]").forEach(btn =>
  btn.addEventListener("click", () =>
    gsap.to(window, { duration: 1, scrollTo: btn.dataset.scrollto, ease: "power2.inOut" })
  )
);

/* 8 · OBSERVER */
const dot = "#observer-dot";
Observer.create({
  target: "#observer-pad",
  type: "wheel,touch,pointer",
  onChange: (self) => gsap.to(dot, {
    x: `+=${self.deltaX}`, y: `+=${self.deltaY}`,
    duration: 0.4, ease: "power2.out", overwrite: true
  })
});

/* 9 · DRAWSVG */
let drawn = false;
gsap.set("#draw-path", { drawSVG: "0%" });
document.getElementById("draw-run").addEventListener("click", () => {
  gsap.to("#draw-path", { drawSVG: drawn ? "0%" : "100%", duration: 1.2, ease: "power1.inOut" });
  drawn = !drawn;
});

/* 10 · MORPHSVG */
let morphed = false;
document.getElementById("morph-run").addEventListener("click", () => {
  gsap.to("#morph", {
    morphSVG: morphed ? "M100,20 L180,180 L20,180 Z" : "#morph-end",
    fill: morphed ? "#f472b6" : "#2dd4bf",
    duration: 1, ease: "power2.inOut"
  });
  morphed = !morphed;
});

/* 11 · TEXTPLUGIN */
const lines = ["GSAP is free now.", "Every plugin included.", "Go build something."];
let li = 0;
document.getElementById("type-run").addEventListener("click", () => {
  gsap.to("#type-target", { duration: 1.5, text: lines[li % lines.length], ease: "none" });
  li++;
});
