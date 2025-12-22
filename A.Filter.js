    document.addEventListener("DOMContentLoaded", () => {
      const filterToggleBtn = document.querySelector(".filter-toggle");
      const filterBox = document.querySelector(".filter-box");
      const dropdownBtns = document.querySelectorAll(".dropdown-btn");
      const dropdownLists = document.querySelectorAll(".dropdown-list");
      const removeFilterBtn = document.querySelector(".remove-filter");
      const movieCards = document.querySelectorAll(".card");

      const selectedType = document.getElementById("selectedType");
      const selectedGenre = document.getElementById("selectedGenre");
      const selectedYear = document.getElementById("selectedYear");

      let filters = {
        type: null,
        genre: null,
        year: null,
      };

      filterToggleBtn.addEventListener("click", () => {
        filterBox.classList.toggle("show");
      });

      dropdownBtns.forEach(btn => {
        btn.addEventListener("click", () => {
          const targetId = btn.getAttribute("data-target");
          const targetList = document.getElementById(targetId);

          dropdownLists.forEach(list => {
            if (list !== targetList) list.style.display = "none";
          });

          targetList.style.display =
            targetList.style.display === "block" ? "none" : "block";
        });
      });

      document.addEventListener("click", (e) => {
        if (!e.target.closest(".filter-section")) {
          dropdownLists.forEach(list => list.style.display = "none");
        }
      });

      // Selection logic
      dropdownLists.forEach(list => {
        list.querySelectorAll("span").forEach(option => {
          option.addEventListener("click", () => {
            const category = list.id;
            const value = option.textContent;

            filters[category.slice(0, -1)] = value;

            // Show selected value
            if (category === "types") selectedType.textContent = value;
            if (category === "genres") selectedGenre.textContent = value;
            if (category === "years") selectedYear.textContent = value;

            removeFilterBtn.style.display = "inline-block";
            applyFilters();
          });
        });
      });

      removeFilterBtn.addEventListener("click", () => {
        filters = { type: null, genre: null, year: null };
        selectedType.textContent = "";
        selectedGenre.textContent = "";
        selectedYear.textContent = "";
        removeFilterBtn.style.display = "none";
        applyFilters();
      });

    function applyFilters() {
      movieCards.forEach(card => {
        // Type match (exact)
        const matchType = !filters.type || card.dataset.type === filters.type;
        // Genre match (partial, case-insensitive)
        const matchGenre = !filters.genre || (card.dataset.genre && card.dataset.genre.toLowerCase().split(/,|\||-/).map(g => g.trim()).includes(filters.genre.toLowerCase()));
        // Year match (exact)
        const matchYear = !filters.year || card.dataset.year === filters.year;

        if (matchType && matchGenre && matchYear) {
          card.classList.remove("hidden");
          card.style.position = "";
          card.style.display = "";
        } else {
          card.classList.add("hidden");
          card.style.position = "absolute";
          card.style.display = "none";
        }
      });
    }
    });