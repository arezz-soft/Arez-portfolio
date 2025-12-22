    const users = [
      { name: 'Arez', image: './pictures/Arez.jpg', role: 'Admin' },
      { name: 'Hasty', image: './pictures/Hasty.jpg', role: 'Translator' },
      { name: 'Paywand', image: './pictures/Paiwand.jpg', role: 'Designer' },
      { name: 'Dyar', image: './pictures/Dyar.jpg', role: 'Moderator' }
    ];

    const userCountEl = document.getElementById('userCount');
    const usersContainer = document.getElementById('usersContainer');
    let visible = false;

    userCountEl.textContent = users.length;

    function toggleUsers() {
      visible = !visible;
      usersContainer.style.display = visible ? 'flex' : 'none';
    }

    function renderUsers() {
      usersContainer.innerHTML = '';
      users.forEach((user, index) => {
        const card = document.createElement('div');
        card.className = 'user-card';

        card.innerHTML = `
          <img src="${user.image}" alt="${user.name}" class="user-img">
          <div class="user-name">${user.name}</div>
          <div class="user-role" id="role-${index}">
            <span>${user.role}</span>
            <span class="edit-icon" onclick="editRole(${index})">✏️</span>
          </div>
        `;
        usersContainer.appendChild(card);
      });
    }

    function editRole(index) {
      const roleDiv = document.getElementById(`role-${index}`);
      const currentRole = users[index].role;

      roleDiv.innerHTML = `
        <input class="role-input" id="input-${index}" value="${currentRole}" />
        <button class="save-role-btn" onclick="saveRole(${index})">Save</button>
      `;
    }

    function saveRole(index) {
      const newRole = document.getElementById(`input-${index}`).value.trim();
      if (newRole !== '') {
        users[index].role = newRole;
        renderUsers();
      }
    }

    renderUsers();