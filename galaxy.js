const canvas = document.getElementById("galaxy");
const ctx = canvas.getContext("2d");
const folder = document.getElementById("folder");
const music = document.getElementById("music");

canvas.width = innerWidth;
canvas.height = innerHeight;

const cx = canvas.width / 2;
const cy = canvas.height / 2;
const particles = [];

class Particle {
  constructor() {
    this.angle = Math.random() * Math.PI * 2;
    this.radius = Math.random() * Math.max(cx, cy);
    this.speed = 0.002 + Math.random() * 0.003;
    this.size = Math.random() * 2;
  }
  update() {
    this.angle += this.speed;
    this.radius *= 0.995;
  }
  draw() {
    const x = cx + Math.cos(this.angle) * this.radius;
    const y = cy + Math.sin(this.angle) * this.radius;
    ctx.fillStyle = "rgba(200,150,255,0.8)";
    ctx.beginPath();
    ctx.arc(x, y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

for (let i = 0; i < 900; i++) {
  particles.push(new Particle());
}

function animate() {
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animate);
}

folder.addEventListener("click", () => {
  folder.classList.add("open");
  canvas.classList.add("active");
  music.volume = 0.5;
  music.play();
  animate();
});

window.onresize = () => {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
};
