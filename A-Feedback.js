    // Feedback form logic

    function openFeedbackForm() {
      document.getElementById('feedbackOverlay').style.display = 'flex';
    }

    function closeFeedbackForm() {
      document.getElementById('feedbackOverlay').style.display = 'none';
    }

    document.addEventListener("DOMContentLoaded", () => {
      console.log("Feedback page loaded with horizontal line layout!");
    });

  let selectedRating = 0;

  // Interactive star rating
  document.querySelectorAll("#starRating i").forEach(star => {
    star.addEventListener("mouseover", () => {
      const val = +star.dataset.value;
      highlightStars(val);
    });

    star.addEventListener("click", () => {
      selectedRating = +star.dataset.value;
      highlightStars(selectedRating);
    });
  });

  function highlightStars(rating) {
    document.querySelectorAll("#starRating i").forEach(star => {
      star.classList.toggle("active", +star.dataset.value <= rating);
    });
  }


// Display all feedbacks from localStorage
function renderStars(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars += `<i class="fas fa-star"></i>`;
    } else {
      stars += `<i class="far fa-star"></i>`;
    }
  }
  return stars;
}

function displayAllFeedback() {
  let allFeedback = [];
  try {
    allFeedback = JSON.parse(localStorage.getItem('allFeedback') || '[]');
  } catch (e) { allFeedback = []; }
  const container = document.getElementById("feedbackList");
  container.innerHTML = allFeedback.map(fb => `
    <div class="feedback-card">
      <div class="feedback-header">
        <div class="feedback-user">
          <img src="${fb.img}" alt="User" class="user-image">
          <div class="user-info">
            <h3 class="user-name">${fb.name}</h3>
            <div class="user-rating">
              ${renderStars(fb.rating)}
            </div>
          </div>
        </div>
        <div class="feedback-time">${fb.time ? new Date(fb.time).toLocaleString() : ''}</div>
      </div>
      <div class="horizontal-line"></div>
      <div class="feedback-text">
        ${fb.feedback}
      </div>
      <div class="movie-preview">
        <img src="${fb.movieImg}" alt="Movie Poster" class="movie-thumb">
        <a href="${fb.movieLink}" class="watch-btn" >🎬 Watch Now</a>
      </div>
    </div>
  `).join('');
}


  // Add sample feedbacks for testing
  function addSampleFeedbacks() {
    const sampleFeedbacks = [
      {
        name: "Arez Dler",
        img: "./pictures/Arez.jpg",
        feedback: "Amazing movie experience! Highly recommend.",
        rating: 5,
        movieImg: "./pictures/Avatar.jpeg",
        movieLink: "test_Movie-detail.html?movie=avatar",
        movieTitle: "Avatar",
        time: new Date().toISOString()
      },
      {
        name: "Hasty Mohsin",
        img: "https://ui-avatars.com/api/?name=Hasty+.",
        feedback: "Loved the action scenes and storyline!",
        rating: 4,
        movieImg: "./pictures/James.jpeg",
        movieLink: "test_Movie-detail.html?movie=james-bond",
        movieTitle: "James Bond",
        time: new Date(Date.now() - 3600000).toISOString()
      },
      {
        name: "Mstafa Abdulrahman",
        img: "https://ui-avatars.com/api/?name=Mstafa+.",
        feedback: "Great story and visuals. Will watch again!",
        rating: 3,
        movieImg: "./pictures/Inception.jpg",
        movieLink: "test_Movie-detail.html?movie=inception",
        movieTitle: "Inception",
        time: new Date(Date.now() - 86400000).toISOString()
      },
      {
        name: "Paywand Peshawa",
        img: "https://ui-avatars.com/api/?name=Paywand+.",
        feedback: "Good but a bit confusing at times.",
        rating: 3,
        movieImg: "./pictures/Joker.jpeg",
        movieLink: "test_Movie-detail.html?movie=joker",
        movieTitle: "Joker",
        time: new Date(Date.now() - 2*86400000).toISOString()
      },
      {
        name: "Abdulhakim",
        img: "https://ui-avatars.com/api/?name=Galla+.",
        feedback: "Queen's Gambit inspired me to play chess!",
        rating: 2,
        movieImg: "./pictures/Gambit.jpeg",
        movieLink: "test_Movie-detail.html?movie=queens-gambit",
        movieTitle: "Queen's Gambit",
        time: new Date(Date.now() - 5*86400000).toISOString()
      },
      {
        name: "ali",
        img: "https://ui-avatars.com/api/?name=Niveen+.",
        feedback: "Breaking Bad is a masterpiece of storytelling.",
        rating: 5,
        movieImg: "./pictures/Braking.jpeg",
        movieLink: "test_Movie-detail.html?movie=breaking-bad",
        movieTitle: "Breaking Bad",
        time: new Date(Date.now() - 6*86400000).toISOString()
      },
      {
        name: "sivar",
        img: "https://ui-avatars.com/api/?name=Nazeen+.",
        feedback: "Frozen is magical! My kids love it.",
        rating: 4,
        movieImg: "./pictures/Frozen.jpg",
        movieLink: "test_Movie-detail.html?movie=frozen",
        movieTitle: "Frozen",
        time: new Date(Date.now() - 7*86400000).toISOString()
      }
    ];
    // Always reset to sample feedbacks for testing
    localStorage.setItem('allFeedback', JSON.stringify(sampleFeedbacks));
  }

  window.addEventListener('DOMContentLoaded', function() {
    addSampleFeedbacks();
    displayAllFeedback();
  });

  function renderStars(rating) {
    let stars = "";
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars += `<i class="fas fa-star"></i>`;
      } else {
        stars += `<i class="far fa-star"></i>`;
      }
    }
    return stars;
  }