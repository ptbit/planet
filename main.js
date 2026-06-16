const hero = document.querySelector('#hero');
const layers = document.querySelectorAll('.parallax-layer');

let targetX = 0;
let targetY = 0;

let currentX = 0;
let currentY = 0;

const lerp = (start, end, factor) => {
  return start + (end - start) * factor;
};

window.addEventListener('mousemove', (event) => {
  const x = event.clientX / window.innerWidth - 0.5;
  const y = event.clientY / window.innerHeight - 0.5;

  targetX = x * 2;
  targetY = y * 2;
});

window.addEventListener('mouseleave', () => {
  targetX = 0;
  targetY = 0;
});

function animateParallax() {
  currentX = lerp(currentX, targetX, 0.08);
  currentY = lerp(currentY, targetY, 0.08);

  layers.forEach((layer) => {
    const depth = Number(layer.dataset.depth || 0);
    const scale = Number(layer.dataset.scale || 1);

    const moveX = currentX * depth;
    const moveY = currentY * depth;

    layer.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) scale(${scale})`;
  });

  requestAnimationFrame(animateParallax);
}

animateParallax();