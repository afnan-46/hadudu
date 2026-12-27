if (location.host === 'afnan-46.github.io') location.replace('https://hadudu.onrender.com/portfolio/'); // the first address
// The chant at the top is the reader's breath: it runs down on the way through the page, with one syllable left at home.
const du = [...document.querySelectorAll('#dom b')];
let due = false;
const draw = () => {
  due = false; const e = document.documentElement, left = du.length - (du.length - 1) * Math.min(1, scrollY / Math.max(1, e.scrollHeight - innerHeight));
  du.forEach((b, i) => { b.style.opacity = i < Math.floor(left) ? 1 : i < left ? 0.25 + (left % 1) * 0.75 : 0.25; });
};
const ask = () => { if (!due) { due = true; requestAnimationFrame(draw); } };
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); draw();
