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

// Verified YouTube resources from search results (video or playlist)
const learningCourses = [
  {
    id: "html-css-freecodecamp",
    title: "Learn HTML & CSS – Full Course for Beginners",
    category: "Web Development",
    skills: ["HTML", "CSS", "Responsive Web Design", "Web Development"],
    difficulty: "Beginner",
    creator: "freeCodeCamp.org (External YouTube Resource)",
    youtubeType: "video",
    youtubeId: "a_iQb1lnAEQ",
    watchUrl: "https://www.youtube.com/watch?v=a_iQb1lnAEQ"
  },
  {
    id: "js-freecodecamp",
    title: "Learn JavaScript - Full Course for Beginners",
    category: "Web Development",
    skills: ["JavaScript", "Web Development"],
    difficulty: "Beginner",
    creator: "freeCodeCamp.org (External YouTube Resource)",
    youtubeType: "video",
    youtubeId: "PkZNo7MFNFg",
    watchUrl: "https://www.youtube.com/watch?v=PkZNo7MFNFg"
  },
  {
    id: "canva-crash-course",
    title: "Learn Canva in 1 Hour! Canva Crash Course for Beginners",
    category: "Graphic Design",
    skills: ["Canva", "Graphic Design"],
    difficulty: "Beginner",
    creator: "External YouTube Resource",
    youtubeType: "video",
    youtubeId: "qrsvT3T56TE",
    watchUrl: "https://www.youtube.com/watch?v=qrsvT3T56TE"
  },
  {
    id: "photoshop-piximperfect",
    title: "Photoshop for Complete Beginners | Lesson 1",
    category: "Graphic Design",
    skills: ["Adobe Photoshop", "Graphic Design"],
    difficulty: "Beginner",
    creator: "PiXimperfect (External YouTube Resource)",
    youtubeType: "video",
    youtubeId: "xTzvQkOll2U",
    watchUrl: "https://www.youtube.com/watch?v=xTzvQkOll2U"
  },
  {
    id: "capcut-course",
    title: "CapCut Video Editing Tutorial for Beginners (2026) | Full Course",
    category: "Video Editing",
    skills: ["CapCut", "Video Editing Basics", "Video Editing"],
    difficulty: "Beginner",
    creator: "External YouTube Resource",
    youtubeType: "video",
    youtubeId: "68KNzsmBarM",
    watchUrl: "https://www.youtube.com/watch?v=68KNzsmBarM"
  },
  {
    id: "premiere-pro-adobe",
    title: "Premiere Pro For Beginners | 2025 Edition | Valentina Vee x Adobe",
    category: "Video Editing",
    skills: ["Premiere Pro", "Video Editing"],
    difficulty: "Intermediate",
    creator: "Adobe Video (External YouTube Resource)",
    youtubeType: "video",
    youtubeId: "48Fn-PQILIY",
    watchUrl: "https://www.youtube.com/watch?v=48Fn-PQILIY"
  },
  {
    id: "digital-marketing-playlist",
    title: "Introduction to Digital Marketing Course",
    category: "Digital Marketing",
    skills: ["Digital Marketing Fundamentals", "SEO", "Social Media Marketing", "Content Writing", "Copywriting", "Blog Writing"],
    difficulty: "Beginner",
    creator: "Simplilearn (External YouTube Playlist)",
    youtubeType: "playlist",
    youtubeId: "PLEiEAq2VkUULAXukX4O2pC5Dlod68wJXD",
    thumbnailVideoId: "PvpRYIl5oo0",
    watchUrl: "https://www.youtube.com/playlist?list=PLEiEAq2VkUULAXukX4O2pC5Dlod68wJXD"
  },
  {
    id: "digital-marketing-full",
    title: "Digital Marketing Full Course for Beginners",
    category: "Digital Marketing",
    skills: ["Digital Marketing Fundamentals", "Social Media Marketing", "SEO", "Content Creation"],
    difficulty: "Intermediate",
    creator: "External YouTube Resource",
    youtubeType: "video",
    youtubeId: "PvpRYIl5oo0",
    watchUrl: "https://www.youtube.com/watch?v=PvpRYIl5oo0"
  },
  {
    id: "n8n-quickstart",
    title: "n8n Quick Start Tutorial: Build Your First Workflow",
    category: "AI & Automation",
    skills: ["n8n Fundamentals", "No-Code Automation", "AI & Automation", "Prompt Engineering", "AI Tools for Beginners"],
    difficulty: "Beginner",
    creator: "n8n (External YouTube Resource)",
    youtubeType: "video",
    youtubeId: "4cQWJViybAQ",
    watchUrl: "https://www.youtube.com/watch?v=4cQWJViybAQ"
  },
  {
    id: "n8n-full-guide",
    title: "n8n Tutorial for Beginners 2026 - Full Guide",
    category: "AI & Automation",
    skills: ["n8n Fundamentals", "No-Code Automation", "AI & Automation"],
    difficulty: "Intermediate",
    creator: "External YouTube Resource",
    youtubeType: "video",
    youtubeId: "1jDEZGjvXbk",
    watchUrl: "https://www.youtube.com/watch?v=1jDEZGjvXbk&vl=en"
  }
];

const INITIAL_COURSE_LIMIT = 6;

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

document.addEventListener("click", () => {
  document.querySelectorAll(".has-popover.popover-open").forEach((open) => {
    open.classList.remove("popover-open");
    const t = open.querySelector(".details-trigger");
    if (t) t.setAttribute("aria-expanded", "false");
  });
});

// ---------- SkillBridge Learning Hub ----------

const coursesGrid = document.getElementById("courses-grid");
const searchInput = document.getElementById("course-search");
const filterChips = document.querySelectorAll(".filter-chip");
const viewAllBtn = document.getElementById("view-all-courses-btn");

let activeCategory = "All";
let searchQuery = "";
let showAllCourses = false;

function getEmbedSrc(course) {
  if (course.youtubeType === "playlist") {
    return `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(course.youtubeId)}`;
  }
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(course.youtubeId)}`;
}

function getThumbnailSrc(course) {
  const thumbId = course.youtubeType === "playlist" ? course.thumbnailVideoId : course.youtubeId;
  return thumbId ? `https://i.ytimg.com/vi/${encodeURIComponent(thumbId)}/hqdefault.jpg` : "";
}

function getFilteredCourses() {
  const q = searchQuery.trim().toLowerCase();

  return learningCourses.filter((course) => {
    const matchesCategory = activeCategory === "All" || course.category === activeCategory;
    if (!matchesCategory) return false;

    if (!q) return true;

    const haystack = [
      course.title,
      course.category,
      course.difficulty,
      course.creator,
      ...(course.skills || [])
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  });
}

function renderCourses() {
  if (!coursesGrid) return;

  const filtered = getFilteredCourses();
  const hasActiveFilter = activeCategory !== "All" || searchQuery.trim().length > 0;
  const shouldLimit = !showAllCourses && !hasActiveFilter;
  const visibleCourses = shouldLimit ? filtered.slice(0, INITIAL_COURSE_LIMIT) : filtered;

  coursesGrid.innerHTML = "";

  if (visibleCourses.length === 0) {
    coursesGrid.innerHTML = `
      <div class="empty-courses">
        <h3>No matching courses found</h3>
        <p>Try a different search keyword or select another category filter.</p>
      </div>
    `;
  } else {
    visibleCourses.forEach((course) => {
      const card = document.createElement("article");
      card.className = "course-card";

      const difficultyClass =
        course.difficulty.toLowerCase() === "intermediate"
          ? "difficulty-intermediate"
          : "difficulty-beginner";

      const thumbSrc = getThumbnailSrc(course);
      const embedSrc = getEmbedSrc(course);

      card.innerHTML = `
        <button
          type="button"
          class="course-thumb"
          data-embed-src="${embedSrc}"
          data-title="${course.title}"
          aria-label="Load embedded preview for ${course.title}"
        >
          ${thumbSrc ? `<img src="${thumbSrc}" alt="${course.title} thumbnail" loading="lazy">` : ""}
          <span class="play-badge" aria-hidden="true">
            <span><i class="fa-solid fa-play"></i></span>
          </span>
        </button>
        <div class="course-body">
          <div class="course-tags">
            <span class="course-tag category">${course.category}</span>
            <span class="course-tag ${difficultyClass}">${course.difficulty}</span>
          </div>
          <h3>${course.title}</h3>
          <p class="course-creator"><i class="fa-brands fa-youtube" aria-hidden="true"></i> ${course.creator}</p>
          <div class="course-actions">
            <a
              href="${course.watchUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="watch-course-btn"
            >
              <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i> Watch Course
            </a>
          </div>
        </div>
      `;

      const thumbBtn = card.querySelector(".course-thumb");
      thumbBtn.addEventListener("click", () => {
        if (thumbBtn.querySelector("iframe")) return;
        const iframe = document.createElement("iframe");
        iframe.src = embedSrc;
        iframe.title = `${course.title} — YouTube Player`;
        iframe.loading = "lazy";
        iframe.allow = "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;

        thumbBtn.innerHTML = "";
        thumbBtn.appendChild(iframe);
      });

      coursesGrid.appendChild(card);
    });
  }

  if (viewAllBtn) {
    if (hasActiveFilter || filtered.length <= INITIAL_COURSE_LIMIT) {
      viewAllBtn.style.display = "none";
    } else {
      viewAllBtn.style.display = "inline-flex";
      viewAllBtn.innerHTML = showAllCourses
        ? `<i class="fa-solid fa-chevron-up" aria-hidden="true"></i> Show Fewer Courses`
        : `<i class="fa-solid fa-chevron-down" aria-hidden="true"></i> View All Courses (${filtered.length})`;
    }
  }
}

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    filterChips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    activeCategory = chip.dataset.category || "All";
    renderCourses();
  });
});

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value || "";
    renderCourses();
  });
}

if (viewAllBtn) {
  viewAllBtn.addEventListener("click", () => {
    showAllCourses = !showAllCourses;
    renderCourses();
  });
}

renderCourses();

// ---------- AOS Init ----------

if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 600,
    once: true,
    offset: 60
  });
}

// ---------- Footer year ----------

document.getElementById("year").textContent = new Date().getFullYear();