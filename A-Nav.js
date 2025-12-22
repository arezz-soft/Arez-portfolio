const DEFAULT_IMAGE = "./pictures/default-user.jpg";

function getUserImage() {
  return localStorage.getItem("userAvatar") || DEFAULT_IMAGE;
}

function renderNav() {
  const nav = document.getElementById('mainNav');
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const userRole = localStorage.getItem('userRole') || 'user';
  const userImage = getUserImage();

  let navHtml = `
    <a href="HomePage.html" class="nav-link">Home <i class="fas fa-home"></i></a>
    <a href="test_Movie.html" class="nav-link">Movies <i class="fas fa-video"></i></a>
    <a href="test_Series.html" class="nav-link">Series <i class="fas fa-tv"></i></a>
    <a href="test_Movie-series.html" class="nav-link">Movie-Series <i class="fas fa-film"></i></a>
    <a href="test_Feedback.html" class="nav-link">Feedback <i class="fas fa-comment-dots"></i></a>
    <div class="dropdown">
      <button class="dropbtn" onclick="toggleDrop('aboutDropdown')">About <i class="fas fa-user-cog"></i></button>
      <div id="aboutDropdown" class="dropdown-content" style="right: -8px;top: 40px; width: 100px;">
        <a href="test_Working.html">Staff</a>
        <a href="test_about_us.html">About Us</a>
      </div>
    </div>
    <div class="search-container">
      <input type="text" placeholder="Search movies or series..." id="searchInput" autocomplete="off" />
      <i class="fas fa-search"></i>
      <div id="searchResults"></div>
    </div>
  `;

  if (isLoggedIn) {
    if (userRole === 'admin') {
      navHtml += `
      <div class="dropdown">
        <button class="dropbtn" onclick="toggleDrop('loginDropdown')">
          <div class="T">
            <div class="T-memberr" style="margin-right: 20px;">
              <img src="${userImage}" alt="Profile" />
            </div>
          </div>
        </button>
        <div id="loginDropdown" class="dropdown-content">
          <p class="Adminn">Admin</p>
          <hr style="margin: 0; border: 1px solid #cccccc7c;">
          <a href="Admin.html"><i class="fas fa-user-tie"></i> Manager</a>
          <hr style="margin: 0; border: 1px solid #cccccc7c;">
          <a href="test_Login.html" onclick="logoutUser();return false;"><i class="fas fa-sign-out-alt"></i> Logout</a>
        </div>
      </div>
      `;
    } else {
      navHtml += `
      <div class="dropdown">
        <button class="dropbtn" onclick="toggleDrop('loginDropdown')">
          <div class="T">
            <div class="T-memberr" style="margin-right: 20px;">
              <img src="${userImage}" alt="Profile" />
            </div>
          </div>
        </button>
        <div id="loginDropdown" class="dropdown-content">
        <p class="Adminn">User</p>
          <hr style="margin: 0; border: 1px solid #cccccc7c;">
          <a href="test_User.html"><i class="fas fa-user"></i> Profile</a>
          <a href="test_User.html"><i class="fas fa-pen"></i> My Feedback</a>
          <hr style="margin: 0; border: 1px solid #cccccc7c;">
          <a href="test_Login.html" onclick="logoutUser();return false;"><i class="fas fa-sign-out-alt"></i> Logout</a>
        </div>
      </div>
      `;
    }
  } else {
    navHtml += `<a href="test_Login.html" class="nav-link"><i class="fas fa-user-plus user-plus-icon"></i></a>`;
  }

  nav.innerHTML = navHtml;

  if (typeof setupSearchListeners === 'function') setupSearchListeners();
}

window.addEventListener('DOMContentLoaded', function() {
  renderNav();
});

  


// Toggle dropdown visibility




  function toggleDrop(id) {
    const dropdown = document.getElementById(id);
    const isShown = dropdown.classList.contains("show");

    // Close all other dropdowns
    document.querySelectorAll(".dropdown-content").forEach(menu => {
      menu.classList.remove("show");
    });

    // Toggle current
    if (!isShown) {
      dropdown.classList.add("show");
    }
  }

  // Close dropdowns when clicking outside
  window.onclick = function(e) {
    if (!e.target.matches('.dropbtn') && !e.target.closest('.dropdown')) {
      document.querySelectorAll(".dropdown-content").forEach(menu => {
        menu.classList.remove("show");
      });
    }
  };







  //scroll to top button



      // Scroll to top button
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    window.onscroll = function() {
      if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        scrollTopBtn.style.display = "block";
      } else {
        scrollTopBtn.style.display = "none";
      }
    };

    function scrollToTop() {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }


// Register/Login toggle functionality

      const wrapper = document.querySelector('.wrapper')
      const registerLink = document.querySelector('.register-link')
      const loginLink = document.querySelector('.login-link')

      registerLink.onclick = () => {
          wrapper.classList.add('active')
      }

      loginLink.onclick = () => {
          wrapper.classList.remove('active')
      }



// Login form submission handling



document.getElementById('loginForm').addEventListener('submit', async function(e) {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  try {
    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: username, password }) // or username if backend expects it
    });

    const data = await response.json();

    if (response.ok) {
      // Save token to localStorage
      localStorage.setItem('token', data.token);
      // Save login status and role (assuming backend returns user role in data.user.isAdmin)
      loginUser(data.user.isAdmin ? 'admin' : 'user');

      alert('Login successful!');
      // Redirect to index page after setting login state
      window.location.href = 'index.html';
    } else {
      alert(data.message || 'Login failed!');
    }
  } catch (err) {
    console.error('Login error:', err);
    alert('Could not connect to server.');
  }
});

// Your existing loginUser and logoutUser functions:

function loginUser(role = 'user') {
  localStorage.setItem('isLoggedIn', 'true');
  localStorage.setItem('userRole', role);
  renderNav();
}

function logoutUser() {
  localStorage.setItem('isLoggedIn', 'false');
  localStorage.setItem('userRole', 'user');
  localStorage.removeItem('token'); // optional: remove token on logout
  renderNav();
}


// Signup form submission handling

document.getElementById('signupForm').addEventListener('submit', async function(e) {
  e.preventDefault();

  const username = document.getElementById('signupUsername').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value.trim();

  if (!username || !email || !password) {
    alert('Please fill in all fields.');
    return;
  }

  try {
    const response = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });

    const data = await response.json();

    if (response.ok) {
      // Save token and login state, assuming backend returns token and user info on signup
      localStorage.setItem('token', data.token);
      loginUser(data.user.isAdmin ? 'admin' : 'user');

      alert('Signup successful! You are now logged in.');
      window.location.href = 'index.html'; // redirect to home/dashboard
    } else {
      alert(data.message || 'Signup failed!');
    }
  } catch (err) {
    console.error('Signup error:', err);
    alert('Could not connect to server.');
  }
});


document.querySelector('.login-link').addEventListener('click', (e) => {
  e.preventDefault();
  document.querySelector('.wrapper').classList.remove('active'); // switch to login form
});

document.querySelector('.register-link').addEventListener('click', (e) => {
  e.preventDefault();
  document.querySelector('.wrapper').classList.add('active'); // switch to signup form
});



// User image handling
// Default avatar path (ensure this is correct relative to your HTML file)




const DEFAULT_AVATAR = "./pictures/default-user.jpg"; // change path as needed

function updateUserImage(newImageUrl) {
  // Save in localStorage
  localStorage.setItem("userAvatar", newImageUrl);

  // Update both profile-pic-box and T image
  document.querySelectorAll(".profile-pic-box img, .T img").forEach(img => {
    img.src = newImageUrl;
  });
}

function loadUserImage() {
  const savedImage = localStorage.getItem("userAvatar") || DEFAULT_AVATAR;
  updateUserImage(savedImage);
}

// Handle image upload (example for <input type="file">)
function handleProfileUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    updateUserImage(e.target.result); // base64 string
  };
  reader.readAsDataURL(file);
}

// Call this after login
function loginUser(role = 'user') {
  localStorage.setItem('isLoggedIn', 'true');
  localStorage.setItem('userRole', role);

  // If new user and no avatar, set default
  if (!localStorage.getItem("userAvatar")) {
    localStorage.setItem("userAvatar", DEFAULT_AVATAR);
  }

  renderNav();
}

// Call loadUserImage after renderNav so images are correct
document.addEventListener("DOMContentLoaded", () => {
  renderNav();
  loadUserImage();
});
