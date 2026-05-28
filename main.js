document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("add-recipe-container");

  const allRecipesContainer = document.querySelector(
    "#all-recipes .recipe-container",
  );

  const favoritesContainer = document.querySelector(
    "#favorites .recipe-container",
  );

  const recentlyCookedContainer = document.querySelector(
    "#recently-cooked .recipe-container",
  );

  const spinBtn = document.getElementById("spin-wheel");

  if (spinBtn) {
    spinBtn.addEventListener("click", spinWheel);
  }

  function spinWheel() {
    const cards = document.querySelectorAll("#all-recipes .recipe-card");

    if (cards.length === 0) {
      alert("No recipes available");
      return;
    }

    const randomIndex = Math.floor(Math.random() * cards.length);

    const selectedCard = cards[randomIndex];

    cards.forEach((card) => card.classList.remove("selected"));

    selectedCard.classList.add("selected");

    selectedCard.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    alert(
      "Today you will cook: " + selectedCard.querySelector("h3").textContent,
    );
  }

  renderAddButton();

  // SEARCH FEATURE

  const searchInput = document.getElementById("search-input");

  searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    document.querySelectorAll("#all-recipes .recipe-card").forEach((card) => {
      const title = card.querySelector("h3").textContent.toLowerCase();

      if (title.includes(value)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });

  // EVENT DELEGATION

  document.addEventListener("click", (e) => {
    // ADD BUTTON

    if (e.target.id === "add-recipe-btn") {
      renderForm();
      return;
    }

    const card = e.target.closest(".recipe-card");

    if (!card) return;

    // EDIT

    if (e.target.classList.contains("edit-btn")) {
      const newName = prompt(
        "Edit recipe name:",
        card.querySelector("h3").textContent,
      );

      if (newName) {
        card.querySelector("h3").textContent = newName;

        saveRecipes();
      }
    }

    // DELETE

    if (e.target.classList.contains("delete-btn")) {
      const id = card.dataset.id;

      if (card.closest("#recently-cooked")) {
        card.remove();
        return;
      }

      document
        .querySelector(`#all-recipes .recipe-card[data-id="${id}"]`)
        ?.remove();

      document
        .querySelector(`#favorites .recipe-card[data-id="${id}"]`)
        ?.remove();

      saveRecipes();
    }

    // FAVORITE

    if (e.target.classList.contains("fav-btn")) {
      toggleFavorite(card);
    }

    // COOK

    if (e.target.classList.contains("cook-btn")) {
      const id = card.dataset.id;

      if (
        recentlyCookedContainer.querySelector(`.recipe-card[data-id="${id}"]`)
      ) {
        alert("Already in Recently Cooked");
        return;
      }

      e.target.textContent = "Cooked";

      e.target.disabled = true;

      const clone = card.cloneNode(true);

      clone.querySelector(".cook-btn")?.remove();

      clone.querySelector(".fav-btn")?.remove();

      clone.querySelector(".edit-btn")?.remove();

      recentlyCookedContainer.prepend(clone);
    }
  });

  // RENDER ADD BUTTON

  function renderAddButton() {
    container.innerHTML = `
            <button id="add-recipe-btn">
                Add New Recipe
            </button>
        `;
  }

  // RENDER FORM

  function renderForm() {
    container.innerHTML = `

            <h2>Add New Recipe</h2>

            <form id="recipe-form">

                <label>
                    Recipe Name:

                    <input
                        type="text"
                        id="recipe-name"
                        required
                    >
                </label>

                <label>
                    Ingredients:

                    <textarea
                        id="ingredient"
                        required
                    ></textarea>
                </label>

                <label>
                    Cooking Time:

                    <input
                        type="number"
                        id="cooking-time"
                        required
                    >
                </label>

                <label>
                    Image URL:

                    <input
                        type="text"
                        id="recipe-image"
                        required
                    >
                </label>

                <div>

                    Difficulty:

                    <label>
                        <input
                            type="radio"
                            name="difficulty"
                            value="Easy"
                            checked
                        >
                        Easy
                    </label>

                    <label>
                        <input
                            type="radio"
                            name="difficulty"
                            value="Medium"
                        >
                        Medium
                    </label>

                    <label>
                        <input
                            type="radio"
                            name="difficulty"
                            value="Hard"
                        >
                        Hard
                    </label>

                </div>

                <button type="submit">
                    Add Recipe
                </button>

            </form>
        `;

    document
      .getElementById("recipe-form")
      .addEventListener("submit", handleAddRecipe);
  }

  // ADD RECIPE

  function handleAddRecipe(e) {
    e.preventDefault();

    const name = document.getElementById("recipe-name").value.trim();

    const ingredient = document.getElementById("ingredient").value.trim();

    const time = document.getElementById("cooking-time").value.trim();

    const image = document.getElementById("recipe-image").value.trim();

    const difficulty = document.querySelector(
      'input[name="difficulty"]:checked',
    ).value;

    const card = document.createElement("div");

    card.className = "recipe-card";

    card.dataset.favorite = "false";

    card.dataset.id = Date.now().toString();

    card.innerHTML = `

            <img
                src="${image}"
                alt="${name}"
                class="recipe-img"
            >

            <h3>${name}</h3>

            <p>
                <strong>Ingredients:</strong>
                ${ingredient}
            </p>

            <p>
                <strong>Time:</strong>
                ${time} mins
            </p>

            <p>
                <strong>Difficulty:</strong>
                ${difficulty}
            </p>

            <div class="card-actions">

                <button class="cook-btn">
                    Cook This
                </button>

                <button class="fav-btn">
                    Favorite
                </button>

                <button class="edit-btn">
                    Edit
                </button>

                <button class="delete-btn">
                    Delete
                </button>

            </div>
        `;

    allRecipesContainer.appendChild(card);

    saveRecipes();

    renderAddButton();

    e.target.reset();
  }

  // FAVORITES

  function toggleFavorite(card) {
    const favBtn = card.querySelector(".fav-btn");

    if (card.dataset.favorite === "true") {
      card.dataset.favorite = "false";

      favBtn.textContent = "Favorite";

      const favCard = favoritesContainer.querySelector(
        `.recipe-card[data-id="${card.dataset.id}"]`,
      );

      if (favCard) favCard.remove();
    } else {
      card.dataset.favorite = "true";

      favBtn.textContent = "Favorited";

      const clone = card.cloneNode(true);

      clone.querySelector(".fav-btn")?.remove();

      clone.querySelector(".edit-btn")?.remove();

      favoritesContainer.appendChild(clone);
    }

    saveRecipes();
  }

  // SAVE

  function saveRecipes() {
    const recipes = [];

    document.querySelectorAll("#all-recipes .recipe-card").forEach((card) => {
      recipes.push({
        id: card.dataset.id,

        favorite: card.dataset.favorite,

        name: card.querySelector("h3").textContent,

        ingredients: card
          .querySelector("p:nth-of-type(1)")
          .innerText.replace("Ingredients:", ""),

        time: card
          .querySelector("p:nth-of-type(2)")
          .innerText.replace("Time:", "")
          .replace("mins", ""),

        difficulty: card
          .querySelector("p:nth-of-type(3)")
          .innerText.replace("Difficulty:", ""),

        image: card.querySelector("img").src,
      });
    });

    localStorage.setItem("recipes", JSON.stringify(recipes));
  }

  // LOAD

  function loadRecipes() {
    const stored = JSON.parse(localStorage.getItem("recipes")) || [];

    stored.forEach((recipe) => {
      const card = document.createElement("div");

      card.className = "recipe-card";

      card.dataset.id = recipe.id;

      card.dataset.favorite = recipe.favorite;

      card.innerHTML = `

                <img
                    src="${recipe.image}"
                    alt="${recipe.name}"
                    class="recipe-img"
                >

                <h3>${recipe.name}</h3>

                <p>
                    <strong>Ingredients:</strong>
                    ${recipe.ingredients}
                </p>

                <p>
                    <strong>Time:</strong>
                    ${recipe.time}
                </p>

                <p>
                    <strong>Difficulty:</strong>
                    ${recipe.difficulty}
                </p>

                <div class="card-actions">

                    <button class="cook-btn">
                        Cook This
                    </button>

                    <button class="fav-btn">
                        ${recipe.favorite === "true" ? "Favorited" : "Favorite"}
                    </button>

                    <button class="edit-btn">
                        Edit
                    </button>

                    <button class="delete-btn">
                        Delete
                    </button>

                </div>
            `;

      allRecipesContainer.appendChild(card);

      if (recipe.favorite === "true") {
        const clone = card.cloneNode(true);

        clone.querySelector(".fav-btn")?.remove();

        clone.querySelector(".edit-btn")?.remove();

        favoritesContainer.appendChild(clone);
      }
    });
  }

  loadRecipes();
});
