const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const themeToggle = document.getElementById("themeToggle");
menuToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  if (menuToggle) menuToggle.textContent = "☰";
}));
themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  themeToggle.textContent = dark ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
});
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const interest = new URLSearchParams(window.location.search).get("interest");
const serviceSelect = document.getElementById("service");
if (interest && serviceSelect) {
  const normalizedInterest = interest.toLowerCase();
  const matchingOption = Array.from(serviceSelect.options).find(option => {
    const optionText = option.textContent.toLowerCase();
    return normalizedInterest.includes("fastapi") && optionText.includes("fastapi")
      || normalizedInterest.includes("python") && !normalizedInterest.includes("fastapi") && optionText === "python coding classes"
      || normalizedInterest.includes("resume") && optionText === "resume review"
      || normalizedInterest.includes("interview") && optionText === "mock interview"
      || normalizedInterest.includes("career guidance") && optionText === "career guidance";
  });
  if (matchingOption) serviceSelect.value = matchingOption.value;
}

const whatsappButton = document.createElement("a");
whatsappButton.className = "whatsapp-button";
whatsappButton.href = "https://wa.me/919603597359?text=" + encodeURIComponent("Hi RaghuTech, I'd like to enquire about your courses or services.");
whatsappButton.target = "_blank";
whatsappButton.rel = "noopener noreferrer";
whatsappButton.setAttribute("aria-label", "Enquire with RaghuTech on WhatsApp");
whatsappButton.textContent = "WhatsApp enquiry";
document.body.appendChild(whatsappButton);
