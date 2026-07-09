gsap.registerPlugin(
  ScrollTrigger, Draggable, InertiaPlugin, Flip,
  MotionPathPlugin, Observer, SplitText, DrawSVGPlugin
);

/* 1 · ScrollTrigger + SplitText — scrubbed char reveal */
const c1 = SplitText.create("#c1-text", { type: "chars" });
gsap.from(c1.chars, {
  scrollTrigger: { trigger: "#combo1", start: "top 75%", end: "top 25%", scrub: true },
  yPercent: 120, opacity: 0, stagger: 0.04, ease: "none"
});

/* 2 · Observer + ScrollTrigger — full-screen slider */
const slides = gsap.utils.toArray(".slide");
let index = 0, sliding = false;
gsap.set(slides, { yPercent: i => i * 100 });
function goTo(dir) {
  const next = index + dir;
  if (sliding || next < 0 || next >= slides.length) return;
  sliding = true;
  index = next;
  gsap.to(slides, {
    yPercent: i => (i - index) * 100,
    duration: 0.7, ease: "power2.inOut",
    onComplete: () => { sliding = false; }
  });
}
Observer.create({
  target: "#slider",
  type: "wheel,touch,pointer",
  wheelSpeed: -1,
  onDown: () => goTo(-1),   // wheel up / swipe down → previous
  onUp: () => goTo(1),      // wheel down / swipe up → next
  tolerance: 12,
  preventDefault: true
});

/* 3 · Draggable + Inertia + Flip — drag to reorder */
const grid = document.getElementById("reorder");
Draggable.create(".card", {
  inertia: true,
  onDrag() {
    const cards = [...grid.children];
    for (const other of cards) {
      if (other === this.target || !this.hitTest(other, "50%")) continue;
      const before = this.target.getBoundingClientRect();
      const state = Flip.getState(cards.filter(c => c !== this.target));
      const ti = cards.indexOf(this.target), oi = cards.indexOf(other);
      ti < oi ? other.after(this.target) : other.before(this.target);
      // ponytail: moving the dragged node shifts its base slot; cancel that shift
      // out of its translate so it stays glued under the cursor.
      const after = this.target.getBoundingClientRect();
      gsap.set(this.target, { x: `-=${after.left - before.left}`, y: `-=${after.top - before.top}` });
      this.update();
      Flip.from(state, { duration: 0.35, ease: "power1.inOut" });
      break;
    }
  },
  onThrowComplete() { gsap.to(this.target, { x: 0, y: 0, duration: 0.3, ease: "power2.out" }); },
  onDragEnd() { if (!this.tween) gsap.to(this.target, { x: 0, y: 0, duration: 0.3, ease: "power2.out" }); }
});

/* 4 · ScrollTrigger + MotionPath + DrawSVG — draw + travel */
gsap.timeline({ scrollTrigger: { trigger: "#combo4", start: "top center", end: "bottom center", scrub: true } })
  .fromTo("#c4-path", { drawSVG: "0%" }, { drawSVG: "100%", ease: "none" }, 0)
  .fromTo("#c4-dot",
    { motionPath: { path: "#c4-path", align: "#c4-path", alignOrigin: [0.5, 0.5], start: 0, end: 0 } },
    { motionPath: { path: "#c4-path", align: "#c4-path", alignOrigin: [0.5, 0.5], start: 0, end: 1 }, ease: "none" }, 0);

/* 5 · ScrollTrigger + Flip — pinned expand */
const hero = document.getElementById("c5-hero");
function expand(on) {
  const state = Flip.getState(hero);
  hero.classList.toggle("full", on);
  Flip.from(state, { duration: 0.6, ease: "power2.inOut" });
}
ScrollTrigger.create({
  trigger: "#combo5",
  start: "top top",
  end: "+=100%",
  pin: true,
  onEnter: () => expand(true),
  onLeaveBack: () => expand(false)
});
