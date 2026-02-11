const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const overlay = document.getElementById("overlay");
const themeToggle = document.getElementById("themeToggle");
const video = document.getElementById("featuredVideo");
const sections = document.querySelectorAll(".section");
const navLinks = document.querySelectorAll(".nav-link");
const heroTitle = document.querySelector(".parallax");

// Sidebar toggle
menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("active");
  overlay.classList.toggle("active");
});

overlay.addEventListener("click", closeSidebar);

function closeSidebar() {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
}

// Keyboard events
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeSidebar();

  if (e.key === "ArrowDown")
    window.scrollBy({ top: window.innerHeight, behavior: "smooth" });

  if (e.key === "ArrowUp")
    window.scrollBy({ top: -window.innerHeight, behavior: "smooth" });
});

// Parallax (optimized)
window.addEventListener("scroll", () => {
  heroTitle.style.transform =
    `translateY(${window.scrollY * 0.4}px)`;
});

// Reveal sections
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting)
      entry.target.classList.add("visible");
  });
}, { threshold: 0.2 });

sections.forEach(section => revealObserver.observe(section));

// Video autoplay when visible
const videoObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      video.play();
    } else {
      video.pause();
    }
  });
}, { threshold: 0.6 });

videoObserver.observe(video);

// Click to toggle play manually
video.addEventListener("click", () => {
  if (video.paused) video.play();
  else video.pause();
});

// Scroll spy (active nav)
const spyObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.remove("active"));
      document.querySelector(`a[href="#${entry.target.id}"]`)
        ?.classList.add("active");
    }
  });
}, { threshold: 0.6 });

sections.forEach(section => spyObserver.observe(section));

// Theme toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent =
    document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Responsive fix
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) closeSidebar();
});
