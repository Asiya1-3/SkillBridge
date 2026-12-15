// ---------- Data ----------

const packages = [
  {
    name: "Restaurant Growth System",
    price: "₹12,000",
    skills: [
      "Business & competitor research",
      "Restaurant branding",
      "Digital menu design",
      "Website development",
      "Food photography & promo videos",
      "Social media management",
      "Local search optimisation",
      "Customer enquiry automation"
    ]
  },
  {
    name: "Retail Brand Growth System",
    price: "₹15,000",
    skills: [
      "Retail market research",
      "Brand identity development",
      "Product photography",
      "Digital product catalogue",
      "E-commerce website",
      "Social media campaigns",
      "Promotional video production",
      "Customer enquiry automation"
    ]
  },
  {
    name: "Education Growth System",
    price: "₹12,000",
    skills: [
      "Educational market research",
      "Institute branding",
      "Website development",
      "Course catalogue",
      "Admission enquiry forms",
      "Social media marketing",
      "Lead management system",
      "Automated enquiry follow-ups"
    ]
  },
  {
    name: "Real Estate Lead System",
    price: "₹18,000",
    skills: [
      "Property market research",
      "Agency branding",
      "Property photography & videos",
      "Property listing website",
      "Digital brochures",
      "Lead generation forms",
      "Customer relationship management (CRM)",
      "Automated enquiry workflows"
    ]
  }
];

const individualSkills = [
  {
    name: "Content Writing & Copywriting",
    description: "Blogs, articles, social media captions, product descriptions and website content."
  },
  {
    name: "Graphic Designing",
    description: "Logos, promotional posters, brochures, banners, menus and social media creatives."
  },
  {
    name: "Video Editing",
    description: "Instagram reels, YouTube videos, promotional videos and product advertisements."
  },
  {
    name: "Website Development",
    description: "Business websites, landing pages, portfolio websites and website maintenance."
  },
  {
    name: "Social Media Management",
    description: "Managing business social media accounts, scheduling posts and planning content calendars."
  },
  {
    name: "Digital Marketing & SEO",
    description: "Keyword research, SEO optimisation, competitor research and promotional campaigns."
  },
  {
    name: "AI & Business Automation",
    description: "Automating emails, customer responses, lead management and repetitive business workflows."
  },
  {
    name: "Business Research & Support",
    description: "Market research, presentations, data organisation and digital documentation."
  }
];

// ---------- Render: package cards ----------

const packagesGrid = document.getElementById("packages-grid");

packages.forEach((pkg) => {
  const card = document.createElement("article");
  card.className = "package-card has-popover";

  const skillsList = pkg.skills.map((s) => `<li>${s}</li>`).join("");

  card.innerHTML = `
    <h3>${pkg.name}</h3>
    <div class="price-row">
      <span class="price">${pkg.price}</span>
      <button type="button" class="details-trigger" aria-expanded="false">Details</button>
    </div>
    <div class="popover" role="tooltip">
      <ul>${skillsList}</ul>
    </div>
  `;

  packagesGrid.appendChild(card);
});

// ---------- Render: individual skill tiles ----------

const skillsGrid = document.getElementById("skills-grid");

individualSkills.forEach((skill) => {
  const tile = document.createElement("article");
  tile.className = "skill-tile has-popover";
  tile.tabIndex = 0;

  tile.innerHTML = `
    <h3>${skill.name}</h3>
    <div class="popover" role="tooltip">
      <p>${skill.description}</p>
    </div>
  `;

  skillsGrid.appendChild(tile);
});

// ---------- Popover behaviour (hover for mouse, tap/click for touch & keyboard) ----------

document.querySelectorAll(".has-popover").forEach((el) => {
  const trigger = el.querySelector(".details-trigger") || el;

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = el.classList.contains("popover-open");

    // Close any other open popovers first
    document.querySelectorAll(".has-popover.popover-open").forEach((open) => {
      if (open !== el) {
        open.classList.remove("popover-open");
        const t = open.querySelector(".details-trigger");
        if (t) t.setAttribute("aria-expanded", "false");
      }
    });

    el.classList.toggle("popover-open", !isOpen);
    if (trigger.classList.contains("details-trigger")) {
      trigger.setAttribute("aria-expanded", String(!isOpen));
    }
  });
});

// Close any open popover when clicking elsewhere on the page
document.addEventListener("click", () => {
  document.querySelectorAll(".has-popover.popover-open").forEach((open) => {
    open.classList.remove("popover-open");
    const t = open.querySelector(".details-trigger");
    if (t) t.setAttribute("aria-expanded", "false");
  });
});

// ---------- Footer year ----------

document.getElementById("year").textContent = new Date().getFullYear();
