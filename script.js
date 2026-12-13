```javascript
// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
    });
});


// MODAL

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");

const registerBtn = document.getElementById("registerBtn");
const loginBtn = document.getElementById("loginBtn");
const closeModal = document.getElementById("closeModal");

registerBtn.addEventListener("click", () => {
    modalTitle.textContent = "Ro'yxatdan o'tish";
    modal.classList.add("active");
});

loginBtn.addEventListener("click", () => {
    modalTitle.textContent = "Tizimga kirish";
    modal.classList.add("active");
});

closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});


// REGISTRATION FORM

const modalForm = document.getElementById("modalForm");

modalForm.addEventListener("submit", (e) => {
    e.preventDefault();

    alert("So'rovingiz qabul qilindi! Bu hozircha demo shakl.");

    modalForm.reset();
    modal.classList.remove("active");
});


// MASTER SEARCH

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const searchBtn = document.getElementById("searchBtn");

const masterCards = document.querySelectorAll(".master-card");
const emptyMessage = document.getElementById("emptyMessage");

function searchMasters() {

    const searchValue = searchInput.value.toLowerCase().trim();
    const categoryValue = categoryFilter.value;

    let found = 0;

    masterCards.forEach(card => {

        const name = card.dataset.name.toLowerCase();
        const category = card.dataset.category;

        const nameMatch = name.includes(searchValue) ||
                          category.toLowerCase().includes(searchValue);

        const categoryMatch = categoryValue === "all" ||
                              category === categoryValue;

        if (nameMatch && categoryMatch) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }

    });

    emptyMessage.hidden = found !== 0;
}

searchBtn.addEventListener("click", searchMasters);

searchInput.addEventListener("input", searchMasters);

categoryFilter.addEventListener("change", searchMasters);


// MASTER CONTACT

document.querySelectorAll(".contact-btn").forEach(button => {

    button.addEventListener("click", () => {

        const masterName = button.dataset.name;

        alert(
            masterName +
            " bilan bog'lanish uchun hozircha telefon raqami mavjud emas."
        );

    });

});


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {

    e.preventDefault();

    alert("Xabaringiz qabul qilindi! Rahmat.");

    contactForm.reset();

});


// SCROLL ANIMATION

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".service-card, .master-card, .why-card, .job-card, .about-content"
).forEach(element => {

    observer.observe(element);

});


// CURRENT YEAR

const copyright = document.querySelector(".copyright");

copyright.textContent =
    "© " + new Date().getFullYear() +
    " USTA PRO. Barcha huquqlar himoyalangan.";
```