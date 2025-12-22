const { Types } = require("mongoose");

    const movieData = {
      "james-bond": {
        title: "James Bond : No Time To Die",
        type: "movie",
        Types: "English",
        Time: "2h 43m",
        viewer: "45,528",
        year: "2021",
        genre: "Action, Spy, Thriller",
        description: "James Bond embarks on a mission to rescue a kidnapped scientist.",
        poster: "./pictures/James.jpeg",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        servers: [
          "https://www.w3schools.com/html/mov_bbb.mp4",
          "https://media.w3.org/2010/05/sintel/trailer.mp4"
        ]
      },
      "avatar": {
        title: "Avatar",
        year: "2024",
        genre: "Sci-Fi",
        description: "A breathtaking journey into Pandora.",
        poster: "./pictures/Avatar.jpeg",
        video: "https://www.w3schools.com/html/movie.mp4",
        servers: [
          "https://www.w3schools.com/html/movie.mp4"
        ]
      },
      "darling": {
        title: "Darling",
        year: "2018",
        genre: "Fantasy",
        description: "A twisted psychological fantasy of a perfect world.",
        poster: "./pictures/Darling.jpeg",
        video: "https://www.w3schools.com/html/movie.mp4",
        servers: [
          "https://www.w3schools.com/html/movie.mp4"
        ]
      },
      "inception": {
        title: "Inception",
        year: "2010",
        genre: "Thriller",
        description: "A dream within a dream. Mind-bending thriller.",
        poster: "./pictures/Inception.jpg",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        servers: [
          "https://www.w3schools.com/html/mov_bbb.mp4"
        ]
      },
      "frozen": {
        title: "Frozen",
        year: "2013",
        genre: "Animation",
        description: "Let it go! An icy tale of sisterhood.",
        poster: "./pictures/Frozen.jpg",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        servers: [
          "https://www.w3schools.com/html/mov_bbb.mp4"
        ]
      },
      "joker": {
        title: "Joker",
        year: "2019",
        genre: "Crime",
        description: "How a man became Gotham's most feared villain.",
        poster: "./pictures/Joker.jpeg",
        video: "https://www.w3schools.com/html/movie.mp4",
        servers: [
          "https://www.w3schools.com/html/movie.mp4"
        ]
      },
      "squid-game": {
        title: "Squid Game",
        year: "2025",
        genre: "Action",
        description: "Hundreds of players compete in deadly children's games.",
        poster: "./pictures/squid.jpeg",
        video: "https://www.w3schools.com/html/movie.mp4",
        servers: [
          "https://www.w3schools.com/html/movie.mp4"
        ]
      },
      "my-roommate-is-a-gumiho": {
        title: "My Roommate is a Gumiho",
        year: "2024",
        genre: "Fantasy",
        description: "A romantic fantasy between a fox spirit and a student.",
        poster: "./pictures/Gumiho.jpeg",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        servers: [
          "https://www.w3schools.com/html/mov_bbb.mp4"
        ]
      },
      "the-queens-gambit": {
        title: "Queen's Gambit",
        year: "2025",
        genre: "Drama",
        description: "A chess prodigy's rise through genius and struggle.",
        poster: "./pictures/Gambit.jpeg",
        video: "https://www.w3schools.com/html/movie.mp4",
        servers: [
          "https://www.w3schools.com/html/movie.mp4"
        ]
      },
      "breaking-bad": {
        title: "Breaking Bad",
        year: "2025",
        genre: "Crime",
        description: "A chemistry teacher turns into a drug kingpin.",
        poster: "./pictures/Braking.jpeg",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        servers: [
          "https://www.w3schools.com/html/mov_bbb.mp4"
        ]
      },
      "w-two-worlds": {
        title: "W: Two Worlds",
        year: "2020",
        genre: "Sci-Fi",
        description: "A woman enters a webtoon world and meets the hero.",
        poster: "./pictures/2world.jpeg",
        video: "https://www.w3schools.com/html/movie.mp4",
        servers: [
          "https://www.w3schools.com/html/movie.mp4"
        ]
      },
      "the-crown": {
        title: "The Crown",
        year: "2023",
        genre: "History",
        description: "The reign of Queen Elizabeth II through the decades.",
        poster: "./pictures/Crown.jpg",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        servers: [
          "https://www.w3schools.com/html/mov_bbb.mp4"
        ]
      }
    };

        const urlParams = new URLSearchParams(window.location.search);
        const movieKey = urlParams.get("movie");
        const movie = movieData[movieKey];

        if (movie) {
          document.getElementById("moviePoster").src = movie.poster;
          document.getElementById("movieLanguage").textContent = movie.Types;
          document.getElementById("movieDuration").textContent = movie.Time;
          document.getElementById("movieViews").textContent = movie.viewer;
          document.getElementById("movieTitle").textContent = movie.title;
          document.getElementById("movieYear").textContent = movie.year;
          document.getElementById("movieGenre").textContent = movie.genre;
          document.getElementById("movieDescription").textContent = movie.description;
          document.getElementById("movieVideo").src = movie.video;

          const serverButtons = document.getElementById("serverButtons");
          movie.servers.forEach((server, i) => {
            const btn = document.createElement("button");
            btn.textContent = `Server ${i + 1}`;
            btn.onclick = () => {
              document.getElementById("movieVideo").src = server;
              document.getElementById("movieVideo").play();
            };
            serverButtons.appendChild(btn);
          });
        } else {
          document.querySelector('.container').innerHTML = '<h2 style="color: var(--accent-color); text-align: center; margin-top: 60px;">Movie not found.</h2>';
        }

        function openFeedbackForm() {
          // Check login state
          const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
          if (!isLoggedIn) {
            alert('You need to create an account or login to add feedback!');
            window.location.href = 'test_Login.html'; // or your login page
            return;
          }
          // Hide user image, movie image, and movie link fields
          document.getElementById('userImage').parentElement.style.display = 'none';
          document.getElementById('movieImage').parentElement.style.display = 'none';
          document.getElementById('movieLink').parentElement.style.display = 'none';
          // Optionally pre-fill name if stored
          const userName = localStorage.getItem('userName') || '';
          document.getElementById('userName').value = userName;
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

      // Handle Feedback Submit
        function submitFeedback() {
          const name = document.getElementById("userName").value.trim();
          const feedback = document.getElementById("feedbackText").value.trim();
          // Get user image from account (simulate)
          const img = localStorage.getItem('userImage') || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(name);
          // Get movie info from current movie
          const movieImg = movie ? movie.poster : '';
          const movieLink = window.location.href;
          if (!name || !feedback || selectedRating === 0) {
            alert("Please fill out all fields and select a rating.");
            return;
          }
          // Save feedback to localStorage for test_Feedback.html
          const feedbackObj = {
            name,
            img,
            feedback,
            rating: selectedRating,
            movieImg,
            movieLink,
            movieTitle: movie ? movie.title : '',
            time: new Date().toISOString()
          };
          let allFeedback = [];
          try {
            allFeedback = JSON.parse(localStorage.getItem('allFeedback') || '[]');
          } catch (e) { allFeedback = []; }
          allFeedback.unshift(feedbackObj);
          localStorage.setItem('allFeedback', JSON.stringify(allFeedback));

          // Optionally show on this page too
          const cardHTML = `
            <div class="feedback-card">
              <div class="feedback-header">
                <div class="feedback-user">
                  <img src="${img}" alt="User" class="user-image">
                  <div class="user-info">
                    <h3 class="user-name">${name}</h3>
                    <div class="user-rating">
                      ${renderStars(selectedRating)}
                    </div>
                  </div>
                </div>
                <div class="feedback-time">Just now</div>
              </div>
              <div class="horizontal-line"></div>
              <div class="feedback-text">
                ${feedback}
              </div>
              <div class="movie-preview">
                <img src="${movieImg}" alt="Movie Poster" class="movie-thumb">
                <a href="${movieLink}" class="watch-btn" target="_blank">🎬 Watch Now</a>
              </div>
            </div>
          `;
          const container = document.getElementById("feedbackList");
          container.insertAdjacentHTML("afterbegin", cardHTML);
          // Clear form
          document.getElementById("userName").value = "";
          document.getElementById("feedbackText").value = "";
          selectedRating = 0;
          highlightStars(0);
          // Redirect to feedback page
          window.location.href = 'test_Feedback.html';
        }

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