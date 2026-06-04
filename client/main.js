const gamesContainer = document.querySelector("#games");

const searchInput = document.querySelector("#search");

const sortSelect = document.querySelector("#sort");

async function getGames() {
  let url = "http://localhost:5000/games";

  const searchValue = searchInput.value;

  const sortValue = sortSelect.value;

  const queryParams = [];

  if (searchValue) {
    queryParams.push(`search=${encodeURIComponent(searchValue)}`);
  }

  if (sortValue) {
    queryParams.push(`sort=${sortValue}`);
  }

  if (queryParams.length > 0) {
    url += `?${queryParams.join("&")}`;
  }

  const response = await fetch(url);

  const games = await response.json();

  gamesContainer.innerHTML = "";

  games.forEach((game) => {
    gamesContainer.innerHTML += `
      <div class="game">

        <h2>${game.title}</h2>

        <p>${game.genre}</p>

        <p>${game.releaseYear}</p>

        <p>
          Completed:
          ${game.completed}
        </p>

      </div>
    `;
  });
}

getGames();

searchInput.addEventListener("input", getGames);

sortSelect.addEventListener("change", getGames);

const suggestions = document.querySelector("#suggestions");

const gameNames = [
  "Minecraft",
  "Skyrim",
  "Red Dead Redemption 2",
  "Cities Skylines",
  "Assassin's Creed Shadows",
  "Grand Theft Auto V",
  "Assassin's Creed IV: Black Flag",
  "Assassin's Creed III",
  "Call of Duty Black Ops 2",
  "Palworld",
  "The Sims 3",
  "Sims",
  "Planet Zoo",
  "It Takes Two",
  "Split Fiction",
  "A Way Out",
  "The Last of Us Part I",
  "The Last of Us Part II",
];

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  suggestions.innerHTML = "";

  if (!value) return;

  const matches = gameNames.filter((name) =>
    name.toLowerCase().startsWith(value),
  );

  matches.forEach((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    li.addEventListener("click", () => {
      searchInput.value = name;
      suggestions.innerHTML = "";
      getGames();
    });
    suggestions.appendChild(li);
  });
});
