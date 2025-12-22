let selectedRating = 0;

document.querySelectorAll("#starRating i").forEach(star => {
  star.addEventListener("mouseover", () => highlightStars(+star.dataset.value));
  star.addEventListener("mouseout", () => highlightStars(selectedRating));
  star.addEventListener("click", () => { selectedRating = +star.dataset.value; highlightStars(selectedRating); });
});

function highlightStars(rating) {
  document.querySelectorAll("#starRating i").forEach(star => {
    star.classList.toggle("selected", +star.dataset.value <= rating);
  });
}

function openFeedbackForm() {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  if (!isLoggedIn) {
    alert('You need to login to add feedback!');
    window.location.href = 'test_Login.html';
    return;
  }
  document.getElementById('feedbackOverlay').style.display = 'flex';
}

function closeFeedbackForm() {
  document.getElementById('feedbackOverlay').style.display = 'none';
}

async function submitFeedback() {
  const feedbackText = document.getElementById('feedbackText').value.trim();
  if (!feedbackText || selectedRating === 0) {
    alert('Please leave feedback and rating.');
    return;
  }

  const userId = localStorage.getItem('userId');
  const movieKey = new URLSearchParams(window.location.search).get("movie");
  const movieTitle = document.getElementById("movieTitle").textContent;
  const userImage = localStorage.getItem('userImage') || 'default-user.png';

  // Minimal payload
  const payload = { userId, movieKey, movieTitle, feedbackText, rating: selectedRating, userImage };

  try {
    const res = await fetch('http://localhost:3000/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const savedFeedback = await res.json();

    // Display immediately
    addFeedbackToPage(savedFeedback);

    // Clear form
    document.getElementById('feedbackText').value = '';
    selectedRating = 0;
    highlightStars(0);
    closeFeedbackForm();

  } catch (err) {
    console.error(err);
    alert('Failed to save feedback.');
  }
}



function addFeedbackToPage(fb) {
  const container = document.getElementById('feedbackList');
  const cardHTML = `
    <div class="feedback-card">
      <div class="feedback-header">
        <div class="feedback-user">
          <img src="${fb.userImage}" class="user-image">
          <div class="user-info">
            <h3 class="user-name">${fb.userName}</h3>
            <div class="user-rating">${renderStars(fb.rating)}</div>
          </div>
        </div>
        <div class="feedback-time">Just now</div>
      </div>
      <div class="horizontal-line"></div>
      <div class="feedback-text">${fb.feedbackText}</div>
      <div class="movie-preview">
        <img src="${fb.movieImage || ''}" class="movie-thumb">
        <a href="test_movie-detail.html?movie=${fb.movieKey}" class="watch-btn">🎬 Watch Now</a>
      </div>
    </div>
  `;
  container.insertAdjacentHTML("afterbegin", cardHTML);
}

function renderStars(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) stars += i <= rating ? `<i class="fas fa-star"></i>` : `<i class="far fa-star"></i>`;
  return stars;
}

/*now listen , when the user click on a movie or series ! 
it open movie-detail page ! its good then 
when click on "add feedback" i wanna it just feedback user and rating ! ( remove username , i wanna it directly added )
 when the user submit feedback! it directly add to 2 places! ( user page - my feedback ! , feedback page ) 
 expect this ( it should be save in my database " you should be make a backend for save feedback in my database ")  */