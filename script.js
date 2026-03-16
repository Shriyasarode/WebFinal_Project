const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();

    const sectionId = link.getAttribute("href");
    const targetsection = document.querySelector(sectionId);

    targetsection.scrollIntoView({
      behavior: "smooth",
    });
  });
});

window.addEventListener("scroll", function () {
  const indicator = document.getElementById("scrollIndicator");
  const scrollTop = window.scrollY;
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / pageHeight) * 100;

  indicator.style.width = scrollPercent + "%";
});

const skillCards = document.querySelectorAll(".skill-card");

function animateSkills() {
  skillCards.forEach(function (card) {
    const cardPosition = card.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;
    if (cardPosition < screenHeight) {
      const skillValue = card.getAttribute("data-skill");
      const progressBar = card.querySelector(".skill-progress");
      progressBar.style.width = skillValue + "%";
    }
  });
}

window.addEventListener("scroll", animateSkills);

const contactForm = document.querySelector(".form");
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  alert(`Thank you ${name}! Your message has been sent successfully.`);
  contactForm.reset();
});

// Menu Icon
const menuIcon = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");

menuIcon.addEventListener("click", function () {
  navbar.classList.toggle("active");
});
