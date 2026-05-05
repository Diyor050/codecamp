const courses = [
  {
    id: 1,
    title: "JavaScript 1-Modul: Basics",
    category: "basic",
    level: "Beginner",
    price: 0,
    icon: "📘",
    description: "Variables, data types, operators, if/else va function asoslari."
  },
  {
    id: 2,
    title: "DOM Manipulation Mastery",
    category: "dom",
    level: "Intermediate",
    price: 15,
    icon: "🧩",
    description: "Element tanlash, class qo‘shish, event listener va modal oynalar."
  },
  {
    id: 3,
    title: "LocalStorage Project",
    category: "project",
    level: "Project",
    price: 19,
    icon: "💾",
    description: "Brauzer xotirasida ma’lumot saqlaydigan real task app."
  },
  {
    id: 4,
    title: "Array Methods",
    category: "basic",
    level: "Beginner",
    price: 9,
    icon: "🔢",
    description: "map, filter, find, reduce metodlarini amaliy misollar bilan o‘rganish."
  },
  {
    id: 5,
    title: "E-commerce Cart JS",
    category: "project",
    level: "Project",
    price: 29,
    icon: "🛒",
    description: "Savatcha, jami narx, o‘chirish va localStorage bilan to‘liq loyiha."
  },
  {
    id: 6,
    title: "Form Validation",
    category: "dom",
    level: "Intermediate",
    price: 12,
    icon: "✅",
    description: "Inputlarni tekshirish, xato chiqarish va to‘g‘ri submit qilish."
  }
];

const courseGrid = document.getElementById("courseGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.getElementById("filterButtons");
const cartPanel = document.getElementById("cartPanel");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");
const themeBtn = document.getElementById("themeBtn");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const preloader = document.getElementById("preloader");
const billingToggle = document.getElementById("billingToggle");
const contactForm = document.getElementById("contactForm");
const typingText = document.getElementById("typingText");

let activeFilter = "all";
let cart = JSON.parse(localStorage.getItem("codecamp_cart")) || [];

window.addEventListener("load", () => {
  setTimeout(() => {
    preloader.classList.add("hide");
  }, 550);
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function saveCart() {
  localStorage.setItem("codecamp_cart", JSON.stringify(cart));
}

function renderCourses() {
  const searchValue = searchInput.value.toLowerCase().trim();

  const filteredCourses = courses.filter((course) => {
    const matchesFilter = activeFilter === "all" || course.category === activeFilter;
    const matchesSearch =
      course.title.toLowerCase().includes(searchValue) ||
      course.description.toLowerCase().includes(searchValue) ||
      course.level.toLowerCase().includes(searchValue);

    return matchesFilter && matchesSearch;
  });

  courseGrid.innerHTML = "";

  if (filteredCourses.length === 0) {
    courseGrid.innerHTML = `<p class="empty">Bunday kurs topilmadi.</p>`;
    return;
  }

  filteredCourses.forEach((course) => {
    const card = document.createElement("article");
    card.className = "course-card reveal show";

    card.innerHTML = `
      <div class="course-image">${course.icon}</div>
      <div class="course-meta">
        <span class="course-tag">${course.category.toUpperCase()}</span>
        <span>${course.level}</span>
      </div>
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <div class="course-bottom">
        <span class="course-price">${course.price === 0 ? "Free" : "$" + course.price}</span>
        <button class="add-btn" data-id="${course.id}">Add</button>
      </div>
    `;

    courseGrid.appendChild(card);
  });
}

function addToCart(courseId) {
  const course = courses.find((item) => item.id === courseId);
  const exists = cart.some((item) => item.id === courseId);

  if (exists) {
    showToast("Bu kurs savatchada bor");
    return;
  }

  cart.push(course);
  saveCart();
  renderCart();
  showToast("Kurs savatchaga qo‘shildi");
}

function removeFromCart(courseId) {
  cart = cart.filter((item) => item.id !== courseId);
  saveCart();
  renderCart();
  showToast("Kurs o‘chirildi");
}

function renderCart() {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="empty show">Savatcha bo‘sh.</p>`;
  }

  cart.forEach((item) => {
    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
    cartItem.innerHTML = `
      <h4>${item.icon} ${item.title}</h4>
      <div>
        <strong>${item.price === 0 ? "Free" : "$" + item.price}</strong>
        <button class="remove-cart" data-id="${item.id}">Remove</button>
      </div>
    `;
    cartItems.appendChild(cartItem);
  });

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = "$" + total;
  cartCount.textContent = cart.length;
}

courseGrid.addEventListener("click", (event) => {
  if (event.target.classList.contains("add-btn")) {
    const id = Number(event.target.dataset.id);
    addToCart(id);
  }
});

cartItems.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove-cart")) {
    const id = Number(event.target.dataset.id);
    removeFromCart(id);
  }
});

searchInput.addEventListener("input", renderCourses);

filterButtons.addEventListener("click", (event) => {
  if (!event.target.classList.contains("filter-btn")) return;

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active");
  });

  event.target.classList.add("active");
  activeFilter = event.target.dataset.filter;
  renderCourses();
});

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("show");
}

function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("show");
}

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Avval kurs tanlang");
    return;
  }

  cart = [];
  saveCart();
  renderCart();
  closeCart();
  showToast("Buyurtma qabul qilindi!");
});

function applyTheme(theme) {
  const dark = theme === "dark";
  document.body.classList.toggle("dark", dark);
  themeBtn.textContent = dark ? "☀️" : "🌙";
  localStorage.setItem("codecamp_theme", theme);
}

themeBtn.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(nextTheme);
});

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section[id]");
  const scrollY = window.scrollY;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 140;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      document.querySelectorAll(".nav-link").forEach((link) => {
        link.classList.remove("active");
      });

      const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
});

const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.14 }
);

revealElements.forEach((element) => revealObserver.observe(element));

const counters = document.querySelectorAll("[data-count]");
let counted = false;

function runCounters() {
  if (counted) return;

  counters.forEach((counter) => {
    const target = Number(counter.dataset.count);
    let current = 0;
    const step = Math.ceil(target / 45);

    const interval = setInterval(() => {
      current += step;

      if (current >= target) {
        current = target;
        clearInterval(interval);
      }

      counter.textContent = current;
    }, 25);
  });

  counted = true;
}

const heroObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    runCounters();
  }
});

heroObserver.observe(document.querySelector(".hero-stats"));

billingToggle.addEventListener("change", () => {
  const yearly = billingToggle.checked;

  document.querySelectorAll("[data-monthly]").forEach((price) => {
    const value = yearly ? price.dataset.yearly : price.dataset.monthly;
    price.textContent = "$" + value;
  });
});

document.getElementById("faqList").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const item = button.parentElement;
  item.classList.toggle("open");
  button.querySelector("span").textContent = item.classList.contains("open") ? "−" : "+";
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("nameInput").value.trim();
  const email = document.getElementById("emailInput").value.trim();
  const message = document.getElementById("messageInput").value.trim();

  if (name.length < 3) {
    showToast("Ism kamida 3 ta harf bo‘lsin");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    showToast("Email noto‘g‘ri");
    return;
  }

  if (message.length < 10) {
    showToast("Xabar kamida 10 ta belgi bo‘lsin");
    return;
  }

  contactForm.reset();
  showToast("Xabaringiz yuborildi!");
});

const typingWords = ["zamonaviy sayt", "portfolio loyiha", "real JS project"];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentWord = typingWords[wordIndex];

  if (!deleting) {
    typingText.textContent = currentWord.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentWord.length) {
      deleting = true;
      setTimeout(typeEffect, 1300);
      return;
    }
  } else {
    typingText.textContent = currentWord.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % typingWords.length;
    }
  }

  setTimeout(typeEffect, deleting ? 55 : 90);
}

applyTheme(localStorage.getItem("codecamp_theme") || "light");
renderCourses();
renderCart();
typeEffect();
