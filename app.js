const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const opened = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");
chatForm.addEventListener("submit", event => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;
  const user = document.createElement("p");
  user.className = "user-message";
  user.textContent = question;
  chatMessages.appendChild(user);
  const answer = document.createElement("p");
  answer.className = "bot-message";
  const q = question.toLowerCase();
  if (q.includes("niveau") || q.includes("formation") || q.includes("prix") || q.includes("tarif")) {
    answer.textContent = "La formation comprend cinq niveaux. Les tarifs actuellement communiqués sont de 500 000 FG/mois pour le niveau 1 et 1 000 000 FG/mois pour le niveau 2. Pour les niveaux 3 à 5, contactez le centre afin de confirmer les tarifs.";
  } else if (q.includes("contact") || q.includes("téléphone") || q.includes("telephone") || q.includes("adresse") || q.includes("lieu")) {
    answer.textContent = "Le centre se trouve à Dondoli – Khoure Marché, Guinée. Téléphones : 624 69 44 50, 612 56 93 89, 611 06 26 95 et 615 43 23 74.";
  } else if (q.includes("traitement") || q.includes("soin") || q.includes("ligne") || q.includes("produit")) {
    answer.textContent = "Le centre présente trois modalités : accueil en salle, accompagnement à distance et informations sur les produits traditionnels. Pour une situation de santé, demandez également l'avis d'un professionnel de santé.";
  } else {
    answer.textContent = "Merci pour votre question. Cet assistant de démonstration ne traite pas encore les questions libres par IA. Contactez le centre au 624 69 44 50 pour obtenir une réponse humaine.";
  }
  chatMessages.appendChild(answer);
  chatInput.value = "";
  chatMessages.scrollTop = chatMessages.scrollHeight;
});

document.getElementById("enrollForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    "Assalamou alaykoum. Je souhaite contacter le centre.",
    `Nom : ${data.get("name")}`,
    `Téléphone : ${data.get("phone")}`,
    `Demande : ${data.get("request")}`,
    `Niveau : ${data.get("level")}`,
    `Message : ${data.get("message") || "Non précisé"}`
  ].join("\\n");
  window.open("https://wa.me/224624694450?text=" + encodeURIComponent(message), "_blank", "noopener");
});