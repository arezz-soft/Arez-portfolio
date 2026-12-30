// 3D Starfield Background
const canvas = document.getElementById('particles-js');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let centerX = canvas.width / 2;
let centerY = canvas.height / 2;

let lastWidth = window.innerWidth;

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  centerX = canvas.width / 2;
  centerY = canvas.height / 2;

  // Only re-initialize stars if width changes significantly (e.g. orientation change)
  // This prevents the "glitch" jump when mobile browser address bars toggle.
  if (Math.abs(window.innerWidth - lastWidth) > 50) {
    init3DStars();
    lastWidth = window.innerWidth;
  }
});

// 3D Star with depth
class Star3D {
  constructor() {
    this.x = (Math.random() - 0.5) * 2000;
    this.y = (Math.random() - 0.5) * 2000;
    this.z = Math.random() * 2000;
    this.color = this.randomColor();
  }

  randomColor() {
    const colors = ['#ffffffff', '#00aaffff'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    this.z -= 1.7; // Move toward viewer

    // Reset if star passes camera
    if (this.z <= 0) {
      this.z = 2000;
      this.x = (Math.random() - 0.5) * 2000;
      this.y = (Math.random() - 0.5) * 2000;
    }
  }

  draw() {
    // Perspective projection
    const scale = 1000 / this.z;
    const x2d = this.x * scale + centerX;
    const y2d = this.y * scale + centerY;
    const size = scale * 3;

    // Fade based on distance
    const opacity = Math.min(1, (2000 - this.z) / 1000);

    if (x2d >= 0 && x2d <= canvas.width && y2d >= 0 && y2d <= canvas.height) {
      ctx.fillStyle = this.color;
      ctx.globalAlpha = opacity;
      ctx.beginPath();
      ctx.arc(x2d, y2d, size, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
}

// Initialize 3D stars
const stars3D = [];

function init3DStars() {
  stars3D.length = 0;
  for (let i = 0; i < 700; i++) {
    stars3D.push(new Star3D());
  }
}

init3DStars();

function animate() {
  // Dark space background with gradient
  const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, canvas.width);
  gradient.addColorStop(0, '#000000');
  gradient.addColorStop(0.5, '#000000');
  gradient.addColorStop(1, '#000000');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Update and draw all stars
  stars3D.forEach(star => {
    star.update();
    star.draw();
  });

  requestAnimationFrame(animate);
}

animate();


function openModal(imageSrc) {
    document.getElementById("modalImg").src = imageSrc;
    document.getElementById("certModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("certModal").style.display = "none";
}



window.addEventListener('DOMContentLoaded', () => {
  const skillsSection = document.querySelector('.skills');
  const skillCircles = document.querySelectorAll('.skill-circle');
  let animationStarted = false;

  // Helper: is element in viewport
  function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top <= window.innerHeight - 100 && rect.bottom >= 0;
  }


  // Run on scroll
  function onScroll() {
    if (isInViewport(skillsSection)) {
      animateSkills();
      window.removeEventListener('scroll', onScroll);
    }
  }

  window.addEventListener('scroll', onScroll);
  // If section already in view
  if (isInViewport(skillsSection)) {
    animateSkills();
  }
});


document.addEventListener("DOMContentLoaded", () => {
  const certificateCards = document.querySelectorAll('.certificate-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, {
    threshold: 0.3
  });

  certificateCards.forEach(card => {
    observer.observe(card);
  });
});



const items = document.querySelectorAll('.timeline-item');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, {
  threshold: 0.3
});

items.forEach(item => {
  observer.observe(item);
});


document.querySelectorAll('.footer-nav a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {

  // Select ALL elements you want to animate
  const elements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {

          // Delay for one-by-one effect
          entry.target.style.transitionDelay = `${index * 0.15}s`;

          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2
    }
  );

  elements.forEach(el => observer.observe(el));

});

// Hamburger Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links a');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');

    // Toggle icon between bars and times (close)
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    } else {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  });

  // Close menu when a link is clicked
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navLinks.classList.remove('active');
      hamburger.classList.remove('active');

      // Reset icon to bars
      const icon = hamburger.querySelector('i');
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    });
  });

  // Smooth scroll for header links
  navItems.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        // Offset for sticky header
        const headerOffset = 70;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    });
  });
});

// Typewriter Effect
const typewriterElement = document.getElementById('typewriter');
const phrases = ['Better work', 'Fast', 'Modern Design', 'Creative Work', 'Responsive Design', 'Innovative', 'Professional'];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 150;

function typeWriter() {
  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 50;
  } else {
    typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 150;
  }

  if (!isDeleting && charIndex === currentPhrase.length) {
    // Pause at end of phrase
    typingSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    // Move to next phrase
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingSpeed = 500;
  }

  setTimeout(typeWriter, typingSpeed);
}

// Start typewriter on page load
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(typeWriter, 1000);
});



/* =================================
   WHATSAPP CONTACT FORM
================================= */

const whatsappForm = document.getElementById("whatsapp-form");

whatsappForm.addEventListener("submit", function (e) {

  e.preventDefault();

  // Replace with your actual WhatsApp number
  const phoneNumber = "9647517039790";

  // Get customer information
  const name = document.getElementById("customer-name").value.trim();

  const message = document.getElementById("customer-message").value.trim();

  // Create WhatsApp message
  const whatsappMessage =
    `Hello Arez! 👋

Name: ${name}

Message:
${message}`;

  // Create WhatsApp URL
  const whatsappURL =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  // Open WhatsApp
  window.open(whatsappURL, "_blank");

});

