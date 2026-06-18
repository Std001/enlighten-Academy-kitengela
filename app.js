const pathway = {
  creche: {
    label: "Foundation care",
    title: "Gentle routines for first school confidence.",
    body: "Warm supervision, language exposure, play, social habits and emotional security."
  },
  playgroup: {
    label: "Playgroup",
    title: "Discovery through movement, play and guided curiosity.",
    body: "Learners explore early communication, sharing, motor skills and classroom routines."
  },
  preprimary: {
    label: "PP1 and PP2",
    title: "Strong pre-primary preparation for CBC progression.",
    body: "Early literacy, numeracy, creativity, environmental awareness and character habits."
  },
  lower: {
    label: "Grade 1 to Grade 3",
    title: "Lower primary skills with close teacher attention.",
    body: "Structured CBC lessons, confidence building, reading growth and individual support."
  },
  upper: {
    label: "Grade 4 to Grade 6",
    title: "Upper primary discipline, leadership and readiness.",
    body: "Learners strengthen independence, academic focus, problem solving and responsibility."
  }
};

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle?.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const pathwayCard = document.querySelector("#pathwayCard");

document.querySelectorAll(".path-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".path-tab").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });

    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    const data = pathway[tab.dataset.level];
    pathwayCard.innerHTML = `
      <span>${data.label}</span>
      <h3>${data.title}</h3>
      <p>${data.body}</p>
    `;
  });
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;
    document.querySelectorAll(".gallery-item").forEach((item) => {
      item.hidden = filter !== "all" && item.dataset.category !== filter;
    });
  });
});

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const closeLightbox = document.querySelector("#closeLightbox");

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = item.dataset.image;
    lightbox.showModal();
  });
});

closeLightbox?.addEventListener("click", () => lightbox.close());

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

document.querySelector("#enquiryForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const parent = form.get("parent") || "Parent";
  const level = form.get("level") || "the selected level";
  const interest = form.get("interest") || "your enquiry";
  const note = document.querySelector("#formNote");

  note.textContent = `${parent}, your ${level} enquiry for ${interest.toString().toLowerCase()} is ready for the admissions desk.`;
});
