const SERVICES = [
  {
    title: "General Construction",
    icon: "hammer",
    image: "assets/2025_projects/outdoor_kitchen_redesign.jpg",
    alt: "Outdoor kitchen with navy cabinets, stone tile, and a stainless grill",
    desc: "Patios, driveways, outdoor kitchens, and other home repairs and improvements.",
  },
  {
    title: "Painting",
    icon: "paintbrush",
    image: "assets/modern_kitchen2.jpg",
    alt: "Finished kitchen with painted walls, cabinets, and stone-look flooring",
    desc: "Interior painting and finish work for rooms such as kitchens and bathrooms.",
  },
  {
    title: "Pressure Cleaning",
    icon: "droplets",
    image: "assets/2025_projects/roof_pressure_cleaning2.jpg",
    alt: "Barrel tile roof in Ave Maria, shown half cleaned",
    desc: "Roof and exterior surface cleaning, including barrel tile roofs.",
  },
  {
    title: "General Cleaning",
    icon: "sparkles",
    image: "assets/exterior-house.jpg",
    alt: "House exterior with a clean driveway, lawn, and landscaping",
    desc: "Cleaning for homes and outdoor living areas.",
  },
  {
    title: "General Woodworking",
    icon: "ruler",
    image: "assets/2025_projects/interiror_shelving.jpg",
    alt: "Custom media wall with lit shelves, a television niche, and a fireplace",
    desc: "Shelving, media walls, and other interior woodwork.",
  },
  {
    title: "Hurricane Shutters Installation",
    icon: "shield",
    image: "assets/shutters-patio.jpg",
    alt: "Closed metal hurricane shutters covering a patio opening",
    desc: "Hurricane shutter installation for homes in Ave Maria.",
  },
];

const PROJECTS = [
  {
    title: "House Exterior",
    category: "Cleaning",
    service: "General Cleaning",
    image: "assets/exterior-house.jpg",
    desc: "Front of a house with a tile roof, driveway, lawn, and landscaping.",
    badge: "Exterior",
    place: "",
  },
  {
    title: "Patio Hurricane Shutters",
    category: "Shutters",
    service: "Hurricane Shutters Installation",
    image: "assets/shutters-patio.jpg",
    desc: "Closed metal hurricane shutters covering a patio opening.",
    badge: "Shutters",
    place: "",
  },
  {
    title: "Accordion Shutters at Windows",
    category: "Shutters",
    service: "Hurricane Shutters Installation",
    image: "assets/shutters-windows.jpg",
    desc: "Accordion shutter housings beside the front windows of a house.",
    badge: "Shutters",
    place: "",
  },
  {
    title: "Patio Redesign",
    category: "Construction",
    service: "General Construction",
    image: "assets/patio_redesign.jpg",
    desc: "Complete outdoor patio redesign upgrading layout, surface finish, and daily usability for Southwest Florida living.",
    badge: "Outdoor Living",
  },
  {
    title: "Patio Waterproofing",
    category: "Construction",
    service: "General Construction",
    image: "assets/waterprofing_patio.jpg",
    desc: "Protective waterproofing treatment designed to shield patio surfaces against heavy Florida rain and humidity.",
    badge: "Surface Protection",
  },
  {
    title: "Driveway Repair",
    category: "Construction",
    service: "General Construction",
    image: "assets/driveway_repair.jpg",
    desc: "Structural leveling and repair restoring cracked and uneven residential driveway sections.",
    badge: "Curb Appeal",
  },
  {
    title: "Driveway Redo",
    category: "Construction",
    service: "General Construction",
    image: "assets/driveway_redo.jpg",
    desc: "Full driveway resurfacing and finish upgrade delivering clean lines and durable long-term wear.",
    badge: "Renovation",
  },
  {
    title: "Patio Floor Restoring",
    category: "Construction",
    service: "General Construction",
    image: "assets/2025_projects/patio_floor_restoring.jpg",
    desc: "Covered patio floor restored to a clean, even finish for everyday outdoor use.",
    badge: "Patio Work",
  },
  {
    title: "Outdoor Kitchen Redesign",
    category: "Construction",
    service: "General Construction",
    image: "assets/2025_projects/outdoor_kitchen_redesign.jpg",
    desc: "Outdoor kitchen rebuild with stone tile, navy cabinets, and a stainless grill.",
    badge: "Outdoor Kitchen",
  },
  {
    title: "Bathroom Remodel",
    category: "Painting",
    service: "Painting",
    image: "assets/2025_projects/bathroom_redecor4.jpg",
    desc: "Finished bathroom remodel with painted walls, marble tile, and updated fixtures.",
    badge: "Interior Finish",
  },
  {
    title: "Primary Bath Remodel",
    category: "Painting",
    service: "Painting",
    image: "assets/2025_projects/baathroom_redecor.jpg",
    desc: "Primary bathroom with a freestanding tub, glass shower, and freshly finished walls.",
    badge: "Interior Finish",
  },
  {
    title: "Kitchen Remodel",
    category: "Painting",
    service: "Painting",
    image: "assets/modern_kitchen2.jpg",
    desc: "Kitchen remodel with painted walls, new cabinets, and a clean finished look.",
    badge: "Interior Finish",
  },
  {
    title: "Bath, Freestanding Tub",
    category: "Painting",
    service: "Painting",
    image: "assets/2025_projects/bathroom_redecor2.jpg",
    desc: "Bathroom finish with marble walls, a freestanding tub, and dual showers.",
    badge: "Interior Finish",
  },
  {
    title: "Tub and Shower Remodel",
    category: "Painting",
    service: "Painting",
    image: "assets/2025_projects/bathroom_redecor3.jpg",
    desc: "White subway tile tub and shower remodel with brass fixtures.",
    badge: "Interior Finish",
  },
  {
    title: "Bathroom Finish Work",
    category: "Painting",
    service: "Painting",
    image: "assets/bathroom2.jpg",
    desc: "Finished bathroom with tub, glass shower, and painted walls.",
    badge: "Interior Finish",
  },
  {
    title: "Roof Cleaning, Before and After",
    category: "Cleaning",
    service: "Pressure Cleaning",
    image: "assets/2025_projects/roof_pressure_cleaning2.jpg",
    desc: "Barrel tile roof in Ave Maria, shown half cleaned after pressure cleaning.",
    badge: "Roof Cleaning",
  },
  {
    title: "Tile Roof Pressure Cleaning",
    category: "Cleaning",
    service: "Pressure Cleaning",
    image: "assets/2025_projects/roof_pressure_cleaning3.jpg",
    desc: "Pressure-cleaned tile roof with the dark uncleaned strip still visible along one edge.",
    badge: "Roof Cleaning",
  },
  {
    title: "Cleaned Barrel Tile Roof",
    category: "Cleaning",
    service: "Pressure Cleaning",
    image: "assets/2025_projects/roof_pressure_cleaning4.jpg",
    desc: "Finished barrel tile roof after cleaning, with palms and the street below.",
    badge: "Roof Cleaning",
  },
  {
    title: "Roof Tile Cleaning",
    category: "Cleaning",
    service: "Pressure Cleaning",
    image: "assets/roof_cleaning1.jpg",
    desc: "Roof tiles during cleaning, with wet cleaned courses beside the house wall.",
    badge: "Roof Cleaning",
  },
  {
    title: "Roof Cleaning, Neighborhood View",
    category: "Cleaning",
    service: "Pressure Cleaning",
    image: "assets/roof_cleaning2.jpg",
    desc: "Cleaned tile roof overlooking nearby Ave Maria homes.",
    badge: "Roof Cleaning",
  },
  {
    title: "Built-in Media Wall",
    category: "Woodworking",
    service: "General Woodworking",
    image: "assets/2025_projects/interiror_shelving.jpg",
    desc: "Custom media wall with lit shelves, a television niche, and a fireplace surround.",
    badge: "Custom Craft",
  },
  {
    title: "Fireplace Media Wall",
    category: "Woodworking",
    service: "General Woodworking",
    image: "assets/2025_projects/interior_extra_shelving.jpg",
    desc: "Wall-mounted television and electric fireplace set into a finished accent wall.",
    badge: "Finish Carpentry",
  },
  {
    title: "Entry Feature Wall",
    category: "Woodworking",
    service: "General Woodworking",
    image: "assets/2025_projects/Interior_Design.jpg",
    desc: "Wood slat feature wall with a floating console and round mirror.",
    badge: "Interior Detail",
  },
  {
    title: "Custom Shelving and Cabinetry",
    category: "Woodworking",
    service: "General Woodworking",
    image: "assets/carpentry1.webp",
    desc: "Tailored residential woodworking installation crafted for clean fit and lasting joinery.",
    badge: "Custom Build",
  },
];

const FORM_ENDPOINT = "https://formsubmit.co/ajax/Jerca2@hotmail.com";

let activeFilter = "All";
let activeLightboxIndex = 0;
let filteredProjectsList = [...PROJECTS];

function selectServiceAndScroll(serviceName) {
  const sel = document.getElementById("service");
  if (sel) sel.value = serviceName;
  document.getElementById("contact").scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => document.getElementById("full-name")?.focus({ preventScroll: true }), 450);
}

function renderServices() {
  const grid = document.getElementById("services-grid");
  grid.innerHTML = SERVICES.map((s) => {
    const media = s.image
      ? `<img src="${s.image}" alt="${s.alt}" class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" />`
      : `<div class="flex h-full w-full flex-col items-center justify-center gap-3 bg-navy blueprint-grid">
            <img src="assets/logo-house-white.png" alt="" class="h-16 w-auto" />
            <span class="text-[11px] font-semibold uppercase tracking-[0.16em] text-amberbrand">Ave Maria, FL</span>
          </div>`;

    return `
        <article class="group flex flex-col h-full overflow-hidden rounded-2xl bg-slatebg border border-slate-200/90 shadow-sm">
          <div class="relative aspect-[16/10] overflow-hidden bg-navy">
            ${media}
            <div class="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy/85 text-amberbrand shadow-sm">
              <i data-lucide="${s.icon}" class="w-5 h-5"></i>
            </div>
          </div>
          <div class="flex flex-1 flex-col p-5 sm:p-6">
            <h3 class="font-display font-bold text-xl text-navy">${s.title}</h3>
            <p class="mt-2 text-sm leading-relaxed text-mutedslate flex-1">${s.desc}</p>
            <button type="button" data-service-cta="${s.title}"
              class="mt-4 inline-flex min-h-11 items-center gap-1.5 py-2 text-sm font-bold text-navy hover:text-amberbrand-hover transition self-start">
              <span>Request this service</span>
              <i data-lucide="arrow-right" class="w-4 h-4 text-amberbrand"></i>
            </button>
          </div>
        </article>
      `;
  }).join("");

  grid.querySelectorAll("[data-service-cta]").forEach((btn) => {
    btn.addEventListener("click", () => selectServiceAndScroll(btn.dataset.serviceCta));
  });
  lucide.createIcons();
}

function renderFilters() {
  const categories = ["All", "Construction", "Woodworking", "Painting", "Cleaning", "Shutters"];
  const counts = {
    All: PROJECTS.length,
    Construction: PROJECTS.filter((p) => p.category === "Construction").length,
    Woodworking: PROJECTS.filter((p) => p.category === "Woodworking").length,
    Painting: PROJECTS.filter((p) => p.category === "Painting").length,
    Cleaning: PROJECTS.filter((p) => p.category === "Cleaning").length,
    Shutters: PROJECTS.filter((p) => p.category === "Shutters").length,
  };
  const container = document.getElementById("project-filters");
  container.innerHTML = categories
    .map((cat) => {
      const isActive = activeFilter === cat;
      return `
          <button type="button" role="tab" aria-selected="${isActive}" data-filter="${cat}"
            class="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition ${
              isActive
                ? "bg-amberbrand border-amberbrand text-navy shadow-sm"
                : "bg-white border-amberbrand/50 text-headingdark hover:border-amberbrand hover:bg-amber-tint"
            }">
            <span>${cat}</span>
            <span class="text-[11px] ${isActive ? "text-navy/80" : "text-mutedslate"}">(${counts[cat]})</span>
          </button>
        `;
    })
    .join("");

  container.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      renderFilters();
      renderProjects();
    });
  });
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  filteredProjectsList =
    activeFilter === "All" ? [...PROJECTS] : PROJECTS.filter((p) => p.category === activeFilter);

  grid.innerHTML = filteredProjectsList
    .map(
      (p, idx) => {
        const place = p.place === undefined ? "Ave Maria, FL" : p.place;
        const alt = place ? `${p.title} in ${place}` : p.title;
        const placeLine = place
          ? `<p class="text-xs text-mutedslate mt-1 flex items-center gap-1">
              <i data-lucide="map-pin" class="w-3.5 h-3.5 text-amberbrand"></i>
              ${place}
            </p>`
          : "";
        return `
        <button type="button" data-project-idx="${idx}"
          class="card-lift group text-left rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm flex flex-col h-full focus:outline-none focus:ring-2 focus:ring-amberbrand">
          <div class="relative aspect-[16/10] w-full overflow-hidden bg-navy">
            <img src="${p.image}" alt="${alt}" class="project-photo" />
            <span class="absolute top-3 left-3 rounded-full bg-white/95 text-navy text-[11px] font-bold px-2.5 py-0.5 shadow-sm">
              ${p.category}
            </span>
          </div>
          <div class="p-4 flex flex-col flex-1">
            <h3 class="font-display font-bold text-base text-navy group-hover:text-amberbrand-hover transition">${p.title}</h3>
            ${placeLine}
            <div class="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-navy/80">
              <span>${p.badge}</span>
              <span class="text-amberbrand-hover inline-flex items-center gap-1">View <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i></span>
            </div>
          </div>
        </button>
      `;
      }
    )
    .join("");

  lucide.createIcons();
  grid.querySelectorAll("[data-project-idx]").forEach((card) => {
    card.addEventListener("click", () => openLightbox(Number(card.dataset.projectIdx)));
  });
}

function openLightbox(idx) {
  activeLightboxIndex = idx;
  const item = filteredProjectsList[activeLightboxIndex];
  if (!item) return;
  const place = item.place === undefined ? "Ave Maria, FL" : item.place;
  document.getElementById("lightbox-category").textContent = place ? `${item.category} · ${place}` : item.category;
  document.getElementById("lightbox-title").textContent = item.title;
  document.getElementById("lightbox-desc").textContent = item.desc;
  document.getElementById("lightbox-visual").innerHTML = `
        <div class="relative rounded-xl overflow-hidden bg-navy border border-slate-200">
          <img src="${item.image}" alt="${place ? `${item.title} in ${place}` : item.title}" class="w-full max-h-[60vh] object-contain bg-navy" />
        </div>
      `;
  document.getElementById("lightbox-modal").classList.remove("hidden");
  lucide.createIcons();
}

function closeLightbox() {
  document.getElementById("lightbox-modal").classList.add("hidden");
}

function init() {
  renderServices();
  renderFilters();
  renderProjects();
  lucide.createIcons();

  document.querySelectorAll("[data-quick-service]").forEach((btn) => {
    btn.addEventListener("click", () => selectServiceAndScroll(btn.dataset.quickService));
  });

  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  menuBtn.addEventListener("click", () => {
    const isOpen = !mobileMenu.classList.contains("hidden");
    mobileMenu.classList.toggle("hidden");
    menuBtn.setAttribute("aria-expanded", String(!isOpen));
  });
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-modal").addEventListener("click", (e) => {
    if (e.target.id === "lightbox-modal") closeLightbox();
  });
  document.getElementById("lightbox-prev").addEventListener("click", () => {
    if (filteredProjectsList.length === 0) return;
    openLightbox((activeLightboxIndex - 1 + filteredProjectsList.length) % filteredProjectsList.length);
  });
  document.getElementById("lightbox-next").addEventListener("click", () => {
    if (filteredProjectsList.length === 0) return;
    openLightbox((activeLightboxIndex + 1) % filteredProjectsList.length);
  });
  document.getElementById("lightbox-quote").addEventListener("click", () => {
    const item = filteredProjectsList[activeLightboxIndex];
    closeLightbox();
    if (item) selectServiceAndScroll(item.service);
  });

  document.addEventListener("keydown", (e) => {
    const lbOpen = !document.getElementById("lightbox-modal").classList.contains("hidden");
    if (e.key === "Escape") {
      closeLightbox();
      document.getElementById("confirm-modal").classList.add("hidden");
    } else if (lbOpen && e.key === "ArrowRight") {
      openLightbox((activeLightboxIndex + 1) % filteredProjectsList.length);
    } else if (lbOpen && e.key === "ArrowLeft") {
      openLightbox((activeLightboxIndex - 1 + filteredProjectsList.length) % filteredProjectsList.length);
    }
  });

  const form = document.getElementById("quote-form");
  const formStatus = document.getElementById("form-status");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("full-name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value.trim();
    const message = document.getElementById("message").value.trim();

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    document.getElementById("err-name").classList.toggle("hidden", Boolean(name));
    document.getElementById("err-email").classList.toggle("hidden", validEmail);
    document.getElementById("err-service").classList.toggle("hidden", Boolean(service));
    document.getElementById("err-message").classList.toggle("hidden", Boolean(message));

    if (!name || !validEmail || !service || !message) return;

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
        document.getElementById("confirm-title").textContent = "Message sent successfully!";
        document.getElementById("confirm-body").textContent =
          `Thanks, ${name}! Your ${service} request was sent. Jerca Services responds within 24 hours via Jerca2@hotmail.com or (239) 692-3133.`;
        document.getElementById("confirm-modal").classList.remove("hidden");
        lucide.createIcons();
        form.reset();
        formStatus.textContent = "";
      } else {
        const fail =
          result.message ||
          "The request did not send. Call (239) 692-3133 or email Jerca2@hotmail.com.";
        formStatus.textContent = fail;
        document.getElementById("confirm-title").textContent = "Message not sent";
        document.getElementById("confirm-body").textContent = fail;
        document.getElementById("confirm-modal").classList.remove("hidden");
        lucide.createIcons();
      }
    } catch (error) {
      const fail = "Network error. Call (239) 692-3133 or email Jerca2@hotmail.com.";
      formStatus.textContent = fail;
      document.getElementById("confirm-title").textContent = "Message not sent";
      document.getElementById("confirm-body").textContent = fail;
      document.getElementById("confirm-modal").classList.remove("hidden");
      lucide.createIcons();
    }
  });

  document.getElementById("confirm-close").addEventListener("click", () => {
    document.getElementById("confirm-modal").classList.add("hidden");
  });
}

window.addEventListener("DOMContentLoaded", init);
