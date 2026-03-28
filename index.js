// 🎬 INTRO → GALAXIE
setTimeout(() => {
  const intro = document.getElementById("intro");
  const galaxy = document.getElementById("galaxy");

  intro.style.opacity = "0";

  setTimeout(() => {
    intro.style.display = "none";
    galaxy.classList.remove("hidden");
  }, 1000);

}, 5000);


// 🪐 OUVRIR PLANÈTE
function openPlanet(id) {
  const galaxy = document.getElementById("galaxy");

  galaxy.style.transform = "scale(1.5)";
  galaxy.style.opacity = "0";

  setTimeout(() => {
    galaxy.style.display = "none";

    let page = document.getElementById(id);
    page.classList.remove("hidden");

    if (id === "p1") typeText("text1", "Bonjour, je m'appelle Gaëtan (oui vous me connaissez, mais c'était pour le texte 😄). J'ai fait tout ce petit site pour toi. Petit message pour ma sœur d’amour : même si je ne le montre pas souvent, tu me manques. J’espère que tu seras heureuse, que tu continueras ta vie paisiblement, et que tu réaliseras tous tes rêves. Je serai toujours là pour toi. Je t’aime ❤️ ");
    if (id === "p2") typeText("text2", "23 décembre 2024… Un jour, un message, et tout a commencé. Une belle aventure est née, un amour pur et sincère. Au début si loin, puis si proches en si peu de temps. Des moments inoubliables, surtout dans la neige, les skis qui glissent… et ce “je t’aime” qui est passé et qui restera gravé pour toujours ❤️ ");
    if (id === "p3") typeText("text3", "Emma, ou plus communément appelée Chacha… Une fille incroyable, belle, gentille et brillante dans ses études. Une personne unique qui mérite tout le bonheur du monde. Voilà… bisous à toi ❤️");
  }, 500);
}


// 🔙 RETOUR
function goBack() {
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));

  const galaxy = document.getElementById("galaxy");
  galaxy.style.display = "flex";
  galaxy.style.opacity = "1";
  galaxy.style.transform = "scale(1)";
}


// ✨ TEXTE ANIMÉ
function typeText(elementId, text) {
  let element = document.getElementById(elementId);
  element.innerHTML = "";

  let i = 0;
  let interval = setInterval(() => {
    element.innerHTML += text[i];
    i++;
    if (i >= text.length) clearInterval(interval);
  }, 50);
}


// ⭐ ÉTOILES ANIMÉES
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];

for (let i = 0; i < 200; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 2
  });
}

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "white";
  stars.forEach(s => {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(animateStars);
}

animateStars();