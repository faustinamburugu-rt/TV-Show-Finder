const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const statusMessage = document.querySelector("#statusMessage");
const showResults = document.querySelector("#showResults");

function showMessage(message) {
    statusMessage.textContent = message;
    statusMessage.hidden = !message;
}

function createShowCard(show) {
    const card = document.createElement("article");
    card.className = "show-card";

    if (show.image && show.image.medium) {
        const poster = document.createElement("img");
        poster.className = "poster";
        poster.src = show.image.medium;
        poster.alt = `${show.name} poster`;
        poster.loading = "lazy";
        card.appendChild(poster);
    } else {
        const posterPlaceholder = document.createElement("div");
        posterPlaceholder.className = "poster-placeholder";
        posterPlaceholder.textContent = "No poster available";
        card.appendChild(posterPlaceholder);
    }

    const content = document.createElement("div");
    content.className = "card-content";

    const title = document.createElement("h3");
    title.className = "show-title";
    title.textContent = show.name;
    content.appendChild(title);

    if (Array.isArray(show.genres) && show.genres.length > 0) {
        const genres = document.createElement("p");
        genres.className = "show-meta";
        genres.textContent = show.genres.join(", ");
        content.appendChild(genres);
    }

    if (show.premiered) {
        const year = document.createElement("p");
        year.className = "show-meta";
        year.textContent = show.premiered.slice(0, 4);
        content.appendChild(year);
    }

    const rating = document.createElement("p");
    rating.className = "show-rating";
    rating.textContent = typeof show.rating?.average === "number"
        ? `Rating: ${show.rating.average}`
        : "No rating yet";
    content.appendChild(rating);

    card.appendChild(content);
    return card;
}

function renderShows(shows) {
    showResults.replaceChildren();

    if (shows.length === 0) {
        showMessage("No shows found. Try a different title.");
        return;
    }

    const fragment = document.createDocumentFragment();
    shows.forEach((show) => {
        fragment.appendChild(createShowCard(show));
    });
    showResults.appendChild(fragment);
    showMessage("");
}

async function searchShows(query) {
    showResults.replaceChildren();
    showMessage("Searching TVmaze...");

    try {
        const response = await fetch(
            `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`
        );

        if (!response.ok) {
            throw new Error(`TVmaze returned status ${response.status}`);
        }

        const results = await response.json();
        const shows = results.map((result) => result.show);
        renderShows(shows);
    } catch (error) {
        console.error("Could not search TVmaze shows:", error);
        showResults.replaceChildren();
        showMessage("We couldn't connect to TVmaze. Check your internet connection and try again.");
    }
}

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = searchInput.value.trim();

    if (!query) {
        showResults.replaceChildren();
        showMessage("Please enter a TV show name.");
        return;
    }

    searchShows(query);
});
