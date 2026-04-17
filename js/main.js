
document.addEventListener("DOMContentLoaded", init);

function init() {
  initActiveNav();
  initThemeToggle(); 
  initBackToTop();
  initYear();
  initAccordion();
  initButton();
  initModal();
  initContactForm();
}


function initActiveNav() {
  const links = document.querySelectorAll(".nav-list a");
  const path = window.location.pathname;

  links.forEach(link => {
    const href = link.getAttribute("href");
    if (href && path.endsWith(href.replace('./', ''))) {
      link.classList.add("active");
    }
  });
}


function initThemeToggle() {
  const btn = document.getElementById("themeBtn");
  if (!btn) return;

  const saved = localStorage.getItem("siteTheme");

  if (saved === "dark") {
    document.body.classList.add("dark-theme");
  }

  btn.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    const isDark = document.body.classList.contains("dark-theme");
    localStorage.setItem("siteTheme", isDark ? "dark" : "light");
  });
}


function initBackToTop() {
  const btn = document.getElementById("topBtn");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    btn.style.display = window.scrollY > 300 ? "block" : "none";
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}


function initYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}


function initAccordion() {
  const buttons = document.querySelectorAll(".accordion-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      
      btn.classList.toggle("active"); 

      const content = btn.nextElementSibling;
      if (content) {
        content.classList.toggle("open");
        // Плавне розкриття через розрахунок висоти
        content.style.maxHeight = content.classList.contains("open") 
          ? content.scrollHeight + "px" 
          : null;
      }
    });
  });
}


function initModal() {
  const modal = document.getElementById("modal");
  const open = document.getElementById("openModal");
  const close = document.getElementById("closeModal");

  if (!modal || !open || !close) return;

  open.addEventListener("click", () => {
    modal.hidden = false;
    modal.style.display = "flex"; 
  });

  const closeModal = () => {
    modal.hidden = true;
    modal.style.display = "none";
  };

  close.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
}


function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const draftKey = "contactDraft";
  const textarea = document.getElementById("message");
  const counter = document.getElementById("charCount");

  if (textarea && counter) {
    textarea.addEventListener("input", () => {
      counter.textContent = `${textarea.value.length} / 500`;
    });
  }

  const saved = localStorage.getItem(draftKey);
  if (saved) {
    const data = JSON.parse(saved);
    Object.keys(data).forEach(key => {
      if (form.elements[key]) form.elements[key].value = data[key];
    });
    if (textarea && counter) counter.textContent = `${textarea.value.length} / 500`;
  }

  form.addEventListener("input", () => {
    const data = Object.fromEntries(new FormData(form).entries());
    localStorage.setItem(draftKey, JSON.stringify(data));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    if (data.name.length < 2 || !data.email.includes("@") || !data.message) {
      alert("Перевірте правильність заповнення полів!");
      return;
    }

    const result = document.getElementById("formResult");
    if (result) {
      result.innerHTML = `
        <div class="card" style="margin-top: 20px; border: 1px solid green;">
          <h3 style="color: green;">Успішно надіслано!</h3>
          <p><strong>Ім’я:</strong> ${data.name}</p>
          <p><strong>Повідомлення:</strong> ${data.message}</p>
        </div>`;
    }

    localStorage.removeItem(draftKey);
    form.reset();
    if (counter) counter.textContent = "0 / 500";
  });
}

function initButton() {
  const btn = document.getElementById("testBtn");
  if (btn) btn.addEventListener("click", () => alert("Працює 😎"));
}