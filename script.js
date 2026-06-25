const posts = [
  {
    id: 1,
    title: "Designing a blog homepage that feels easy to read",
    category: "design",
    author: "Maya",
    date: "2026-06-20",
    readTime: 4,
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
    excerpt: "Good spacing, simple cards, and useful navigation can make a blog feel instantly more trustworthy.",
    body: [
      "A blog homepage should not try to show everything at once. The main job is to help readers quickly understand what the site is about and where to go next.",
      "For this project, the layout uses a featured story, category buttons, search, and article cards. These are simple pieces, but together they make the page feel like a real platform.",
      "The best part is that the design still stays practical. It looks modern without needing a framework or complicated setup."
    ]
  },
  {
    id: 2,
    title: "What students should learn before using big frameworks",
    category: "tech",
    author: "Rohan",
    date: "2026-06-18",
    readTime: 5,
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80",
    excerpt: "HTML, CSS, and JavaScript basics still matter because every framework is built on top of them.",
    body: [
      "Frameworks are useful, but students become stronger when they first understand the browser itself. Structure, styling, and events are the foundation.",
      "This blog platform uses plain JavaScript for filtering, sorting, bookmarks, dark mode, and modals. That makes every interaction easier to understand.",
      "Once these ideas are clear, moving to React, Vue, or another framework feels less mysterious."
    ]
  },
  {
    id: 3,
    title: "A weekend guide to planning a city photo walk",
    category: "travel",
    author: "Aisha",
    date: "2026-06-15",
    readTime: 3,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    excerpt: "Pick a route, choose golden-hour spots, and leave time for small surprises along the way.",
    body: [
      "A photo walk is more fun when it has a loose plan instead of a strict schedule. Choose two or three main spots and connect them with interesting streets.",
      "Look for light, texture, people, signs, and small details. These simple observations often make better photos than famous locations.",
      "After the walk, sort your photos into a tiny story. Beginning, middle, and ending can turn a casual walk into a blog post."
    ]
  },
  {
    id: 4,
    title: "My simple productivity system for project deadlines",
    category: "productivity",
    author: "Neel",
    date: "2026-06-13",
    readTime: 4,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    excerpt: "Break the project into tiny tasks, finish the visible parts first, and test before submission.",
    body: [
      "Deadlines feel less scary when the work is split into small visible tasks. A homepage, a card layout, and a modal are easier to complete than one huge project.",
      "I like making a basic version first, then improving colors, spacing, responsiveness, and interactions.",
      "The final step is testing. Click every button, resize the screen, and check that the project can be opened easily."
    ]
  },
  {
    id: 5,
    title: "Why online culture changes the way we write",
    category: "culture",
    author: "Sara",
    date: "2026-06-10",
    readTime: 6,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
    excerpt: "Short posts, comments, newsletters, and videos all influence modern blog writing.",
    body: [
      "People now discover ideas through many formats. A blog has to compete with short videos, podcasts, and social media posts.",
      "That does not mean long writing is dead. It means articles need clearer openings, better headings, and smoother reading experiences.",
      "Interactive blog features such as search, filters, and reading modals can make the experience feel closer to modern apps."
    ]
  },
  {
    id: 6,
    title: "Choosing colors for a personal blog project",
    category: "design",
    author: "Kabir",
    date: "2026-06-08",
    readTime: 3,
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80",
    excerpt: "A warm background, one strong accent, and readable text colors are enough for a neat design.",
    body: [
      "Color choices do not need to be complicated. Start with a calm background, a readable text color, and one accent that appears on buttons or tags.",
      "This project uses warm paper tones, orange accents, and teal highlights. The dark mode keeps the same personality without becoming too harsh.",
      "The goal is to make the content feel inviting while keeping the interface clear."
    ]
  }
];

const grid = document.querySelector(".articles-grid");
const categories = document.querySelectorAll(".category");
const searchInput = document.querySelector("#search-input");
const searchForm = document.querySelector(".hero-search");
const sortSelect = document.querySelector("#sort-select");
const articleCount = document.querySelector("#article-count");
const emptyState = document.querySelector(".empty-state");
const modal = document.querySelector(".modal");
const modalImage = document.querySelector("#modal-image");
const modalMeta = document.querySelector("#modal-meta");
const modalTitle = document.querySelector("#modal-title");
const modalIntro = document.querySelector("#modal-intro");
const modalBody = document.querySelector("#modal-body");
const closeModal = document.querySelector(".close-modal");
const toast = document.querySelector(".toast");
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const newsletterForm = document.querySelector(".newsletter-form");
const readFeatured = document.querySelector(".read-featured");

let activeCategory = "all";
let savedPosts = new Set();

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(dateString));
}

function getFilteredPosts() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = posts.filter((post) => {
    const matchesCategory = activeCategory === "all" || post.category === activeCategory;
    const searchable = `${post.title} ${post.category} ${post.author} ${post.excerpt}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });

  return filtered.sort((a, b) => {
    if (sortSelect.value === "oldest") {
      return new Date(a.date) - new Date(b.date);
    }
    if (sortSelect.value === "short") {
      return a.readTime - b.readTime;
    }
    return new Date(b.date) - new Date(a.date);
  });
}

function renderPosts() {
  const visiblePosts = getFilteredPosts();
  articleCount.textContent = visiblePosts.length === posts.length
    ? "Showing all posts"
    : `Showing ${visiblePosts.length} post${visiblePosts.length === 1 ? "" : "s"}`;

  emptyState.hidden = visiblePosts.length > 0;
  grid.innerHTML = visiblePosts.map((post) => `
    <article class="post-card reveal visible">
      <img src="${post.image}" alt="${post.title}">
      <div class="post-content">
        <div class="card-meta">
          <span>${post.category}</span>
          <span>${post.readTime} min read</span>
        </div>
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
        <div class="post-actions">
          <button class="read-btn" type="button" data-id="${post.id}">Read</button>
          <button class="save-btn ${savedPosts.has(post.id) ? "saved" : ""}" type="button" data-id="${post.id}">
            ${savedPosts.has(post.id) ? "Saved" : "Save"}
          </button>
        </div>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".read-btn").forEach((button) => {
    button.addEventListener("click", () => openPost(Number(button.dataset.id)));
  });

  document.querySelectorAll(".save-btn").forEach((button) => {
    button.addEventListener("click", () => toggleSave(Number(button.dataset.id)));
  });
}

function openPost(id) {
  const post = posts.find((item) => item.id === id);
  modalImage.src = post.image;
  modalImage.alt = post.title;
  modalMeta.textContent = `${post.category} / ${post.author} / ${formatDate(post.date)} / ${post.readTime} min read`;
  modalTitle.textContent = post.title;
  modalIntro.textContent = post.excerpt;
  modalBody.innerHTML = post.body.map((paragraph) => `<p>${paragraph}</p>`).join("");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  closeModal.focus();
}

function closePost() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function toggleSave(id) {
  const post = posts.find((item) => item.id === id);
  if (savedPosts.has(id)) {
    savedPosts.delete(id);
    showToast(`Removed "${post.title}" from saved posts.`);
  } else {
    savedPosts.add(id);
    showToast(`Saved "${post.title}".`);
  }
  renderPosts();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

categories.forEach((button) => {
  button.addEventListener("click", () => {
    categories.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderPosts();
  });
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  renderPosts();
  document.querySelector("#articles").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", renderPosts);
sortSelect.addEventListener("change", renderPosts);
closeModal.addEventListener("click", closePost);
document.querySelector(".modal-backdrop").addEventListener("click", closePost);

readFeatured.addEventListener("click", () => openPost(4));

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "Light" : "Dark";
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  showToast("Thanks for subscribing. This is a demo form.");
  newsletterForm.reset();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePost();
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

renderPosts();
