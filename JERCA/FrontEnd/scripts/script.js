const menuBtn = document.querySelector("#menu-btn");
const siteNav = document.querySelector("#site-nav");
const form = document.querySelector("#contact-form");
const modal = document.querySelector("#modal");
const modalMsg = document.querySelector("#modal-msg");
const closeModal = document.querySelector("#closeModal");
const formStatus = document.querySelector("#form-status");
const filterBtns = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll("#gallery a");
const FORM_ENDPOINT = "https://formsubmit.co/ajax/Jerca2@hotmail.com";
let galleryInstance = null;

function initGallery() {
  if (galleryInstance) {
    galleryInstance.destroy(true);
  }
  galleryInstance = lightGallery(document.getElementById("gallery"), {
    plugins: [lgVideo, lgZoom, lgThumbnail],
    speed: 400,
    download: false,
    selector: "a:not(.is-hidden)",
    zoom: true,
    thumbnail: true,
  });
}

function setFilter(filter) {
  filterBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-filter") === filter);
  });

  galleryItems.forEach((item) => {
    const category = item.getAttribute("data-category");
    const show = filter === "all" || category === filter;
    item.classList.toggle("is-hidden", !show);
  });

  initGallery();
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    setFilter(btn.getAttribute("data-filter"));
  });
});

document.querySelectorAll("[data-jump-filter]").forEach((link) => {
  link.addEventListener("click", () => {
    setFilter(link.getAttribute("data-jump-filter"));
  });
});

function closeMenu() {
  siteNav.classList.remove("is-open");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.textContent = "Menu";
}

menuBtn.addEventListener("click", () => {
  const open = siteNav.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  menuBtn.textContent = open ? "Close" : "Menu";
});

siteNav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    closeMenu();
    menuBtn.textContent = "Menu";
  }
});

initGallery();

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  formStatus.textContent = "Sending…";

  const formData = new FormData(form);

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData,
    });
    const result = await response.json().catch(() => ({}));

    if (response.ok) {
      modalMsg.textContent = "Quote request sent. We will reply by email or phone.";
      form.reset();
      formStatus.textContent = "";
      modal.showModal();
    } else {
      const message =
        result.message ||
        "The request did not send. Call (239) 692-3133 or email Jerca2@hotmail.com.";
      formStatus.textContent = message;
      modalMsg.textContent = message;
      modal.showModal();
    }
  } catch (error) {
    const message =
      "Network error. Call (239) 692-3133 or email Jerca2@hotmail.com.";
    formStatus.textContent = message;
    modalMsg.textContent = message;
    modal.showModal();
  }
});

closeModal.addEventListener("click", () => {
  modal.close();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.open) {
    modal.close();
  }
});
