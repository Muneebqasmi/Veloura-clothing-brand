window.addEventListener("load", () => {
  const loader = document.querySelector(".loader");

  setTimeout(() => {
    loader.style.opacity = "0";
    loader.style.pointerEvents = "none";
  }, 2000);
});

window.addEventListener("scroll", () => {
  const nav = document.querySelector(".nav");

  if (window.scrollY > 50) {
    nav.style.background = "rgba(10,10,10,0.6)";
    nav.style.backdropFilter = "blur(10px)";
    nav.style.transition = "0.4s ease";
  } else {
    nav.style.background = "transparent";
    nav.style.backdropFilter = "none";
  }
});

const featured = document.querySelector(".featured");

window.addEventListener("scroll", () => {
  const position = featured.getBoundingClientRect().top;
  const screenHeight = window.innerHeight;

  if (position < screenHeight - 150) {
    featured.classList.add("active");
  }
});


const philosophy = document.querySelector(".philosophy");

window.addEventListener("scroll", () => {
  const pos = philosophy.getBoundingClientRect().top;
  const screenH = window.innerHeight;

  if (pos < screenH - 150) {
    philosophy.classList.add("active");
  }
});

let currentScroll = window.scrollY;
let targetScroll = window.scrollY;

window.addEventListener("scroll", () => {
  targetScroll = window.scrollY;
});

function smoothScroll() {
  currentScroll += (targetScroll - currentScroll) * 0.08;

  document.body.style.transform = `translateY(${-currentScroll * 0.05}px)`;

  requestAnimationFrame(smoothScroll);
}

smoothScroll();

const cursor = document.querySelector(".cursor");

window.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});


      
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const navLinksMobile = document.querySelectorAll('.nav_links_mobile a');

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinksMobile.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
      });
    });
  