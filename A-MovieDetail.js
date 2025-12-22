// A-MovieDetail.js
    const movieData = {
      "james-bond": {
        title: "James Bond : No Time To Die",
        year: "2021",
        genre: "Action, Spy, Thriller",
        description: "James Bond embarks on a mission to rescue a kidnapped scientist.",
        poster: "./pictures/James.jpeg",
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        type: "movie",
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
        type: "movie",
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
        type: "movie",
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
        type: "movie",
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
        type: "movie",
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
        type: "movie",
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
        type: "series",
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
        type: "series",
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
        type: "series",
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
        type: "series",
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
        type: "series",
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
        type: "series",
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
        } 

