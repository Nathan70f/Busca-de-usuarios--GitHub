const form = document.getElementById('search-form');
const input = document.getElementById('query');
const resultsContainer = document.querySelector('.users-grid');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const query = input.value;

  if (!query) return;

  const results = await searchUsers(query);
  displayResults(results);
});

async function searchUsers(query) {
  const response = await fetch(`https://api.github.com/search/users?q=${query}`);
  const data = await response.json();
  return data.items;
}

function displayResults(users) {
  resultsContainer.innerHTML = '';

  if (users.length === 0) {
    resultsContainer.innerHTML = '<p>sem resultados.</p>';
    return;
  }

  if (users.length > 0) {
    const removerLoader = document.getElementById('loader');
    if (removerLoader) {
      removerLoader.remove();
    }

  }

  users.forEach(user => {
    const userElement = document.createElement('div');
    userElement.classList.add('user');
    userElement.innerHTML = `
        <article class="user-card" tabindex="0">
      <img class="avatar" src="${user.avatar_url}" alt="${user.login}" width="120" height="120" />
      <div class="user-info">
      <h3 class="user-name">${user.login}</h3>
      <a class="profile-link" href="${user.html_url}" target="_blank">Ver Perfil</a>
    </div>
    </article>
    `;
    resultsContainer.appendChild(userElement);
  });
}
