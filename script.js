particlesJS("particles-js", {
  particles: {
    number: { value: 125},
    color: { value: "#00ffff" },
    shape: { type: "circle" },
    opacity: { value: 0.6 },
    size: { value: 3 },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#00ffff",
      opacity: 0.4,
      width: 1,
    },
    move: {
      enable: true,
      speed: 2,
    }
  }
});

function openModal(src) {
  document.getElementById("modalImg").src = src;
  document.getElementById("certModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("certModal").style.display = "none";
}


document.addEventListener("DOMContentLoaded", () => {
  const bars = document.querySelectorAll('.bar');

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show-bar');
        obs.unobserve(entry.target); // Only once
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => {
    observer.observe(bar);
  });
});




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

