
    // Basic search example (no real data filtering here)
    const movies = [
      {title: 'James Bond', year: '2021', img: './pictures/James.jpeg', type:'movie',genre: 'Action, Spy, Thriller', description: 'James Bond embarks on a mission to rescue a kidnapped scientist.'},
      {title: 'Avatar', year: '2024', img: './pictures/Avatar.jpeg', type:'movie',genre: 'Sci-Fi', description: 'A breathtaking journey into Pandora.'},
      {title: 'Darling', year: '2018', img: './pictures/Darling.jpeg', type:'movie',genre: 'Fantasy', description: 'A twisted psychological fantasy of a perfect world.'},
      {title: 'Inception', year: '2010', img: './pictures/Inception.jpg', type:'movie',genre: 'Thriller', description: 'A dream within a dream. Mind-bending thriller.'},
      {title: 'Frozen', year: '2013', img: './pictures/Frozen.jpg', type:'movie',genre: 'Animation', description: 'Let it go! An icy tale of sisterhood.'},
      {title: 'Joker', year: '2019', img: './pictures/Joker.jpeg', type:'movie',genre: 'Crime', description: 'How a man became Gotham’s most feared villain.'},
      
      {title: 'Squid game', year: '2022', img: './pictures/squid.jpeg', type:'series',genre: 'Sci-Fi', description: 'Aliens and nature.'},
      {title: 'My Roommate is a Gumiho', year: '2024', img: './pictures/Gumiho.jpeg', type:'series',genre: 'Fantasy', description: 'A romantic fantasy between a fox spirit and a student.'},
      {title: 'Queen\'s Gambit', year: '2025', img: './pictures/Gambit.jpeg', type:'series',genre: 'Drama', description: 'A chess prodigy\'s rise through genius and struggle.'},
      {title: 'Breaking Bad', year: '2025', img: './pictures/Braking.jpeg', type:'series',genre: 'Crime', description: 'A chemistry teacher turns into a drug kingpin.'},
      {title: 'W: Two Worlds', year: '2020', img: './pictures/2world.jpeg', type:'series',genre: 'Sci-Fi', description: 'A woman enters a webtoon world and meets the hero.'},
      {title: 'The Crown', year: '2023', img: './pictures/Crown.jpg', type:'series',genre: 'History', description: 'The reign of Queen Elizabeth II through the decades.'}
    ];

    function setupSearchListeners() {
      const input = document.getElementById('searchInput');
      const results = document.getElementById('searchResults');
      if (!input || !results) return;
      input.addEventListener('input', () => {
        const q = input.value.toLowerCase().trim();
        if (!q) return results.style.display = 'none';

        const match = movies.filter(m => m.title.toLowerCase().includes(q));
        if (match.length === 0) {
          results.innerHTML = '<div style="padding:10px;">No results</div>';
          return results.style.display = 'block';
        }

        results.innerHTML = match.map(movie => {
          // Generate a movie key for URL (same as goToDetails)
          const movieKey = movie.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
          return `
            <div class="result-item" onclick="goToDetails('${movieKey}')">
              <img src="${movie.img}" />
              <div>
                <strong>${movie.title}</strong><br>
                <small>${movie.type} | ${movie.genre} | ${movie.year}</small>
              </div>
            </div>
          `;
        }).join('');
        results.style.display = 'block';
      });
    }

  function goToDetails(movieKey) {
    window.location.href = `test_Movie-detail.html?movie=${encodeURIComponent(movieKey)}`;
  }



  //Movie-series open 



    // JavaScript to handle click events on each series card
  document.querySelectorAll('.series-card').forEach(card => {
    card.addEventListener('click', () => {
      const target = card.getAttribute('data-link');
      if (target) {
        window.location.href = target;
      }
    });
  });