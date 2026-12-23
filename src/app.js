const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const resultsCount = document.querySelector("#resultsCount");
const statusMessage = document.querySelector("#statusMessage");
const showResults = document.querySelector("#showResults");
const sortButton = document.querySelector("#sortButton");

let currentShows = [];

function showMessage(message) {
    statusMessage.textContent = message;
    statusMessage.hidden = !message;
}

function getPlainSummary(summary) {
    if (!summary) {
        return "No summary is available for this show.";
    }

    const parsedSummary = new DOMParser().parseFromString(summary, "text/html");
    return parsedSummary.body.textContent.trim().replace(/\s+/g, " ");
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

    const detailsButton = document.createElement("button");
    detailsButton.className = "details-button";
    detailsButton.type = "button";
    detailsButton.textContent = "Details";
    detailsButton.setAttribute("aria-expanded", "false");
    content.appendChild(detailsButton);

    const summary = document.createElement("p");
    summary.className = "show-summary";
    summary.textContent = getPlainSummary(show.summary);
    content.appendChild(summary);

    card.appendChild(content);
    return card;
}

function renderShows(shows) {
    showResults.replaceChildren();

    if (shows.length === 0) {
        showMessage("No shows found. Try a different title.");
        sortButton.disabled = true;
        return;
    }

    const fragment = document.createDocumentFragment();
    shows.forEach((show) => {
        fragment.appendChild(createShowCard(show));
    });
    showResults.appendChild(fragment);
    sortButton.disabled = false;
    showMessage("");
}

async function searchShows(query) {
    showResults.replaceChildren();
    resultsCount.textContent = "";
    sortButton.disabled = true;
    showMessage("Searching TVmaze...");

    try {
        const response = await fetch(
            `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`
        );

        if (!response.ok) {
            throw new Error(`TVmaze returned status ${response.status}`);
        }

        const results = await response.json();
        currentShows = results.map((result) => result.show);
        resultsCount.textContent = `${currentShows.length} ${currentShows.length === 1 ? "show" : "shows"} found for "${query}".`;
        renderShows(currentShows);
    } catch (error) {
        console.error("Could not search TVmaze shows:", error);
        currentShows = [];
        showResults.replaceChildren();
        resultsCount.textContent = "";
        showMessage("We couldn't connect to TVmaze. Check your internet connection and try again.");
    }
}

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = searchInput.value.trim();

    if (!query) {
        showResults.replaceChildren();
        currentShows = [];
        resultsCount.textContent = "";
        sortButton.disabled = true;
        showMessage("Please enter a TV show name.");
        return;
    }

    searchShows(query);
});

showResults.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
        return;
    }

    const detailsButton = event.target.closest(".details-button");
    if (!detailsButton) {
        return;
    }

    const card = detailsButton.closest(".show-card");
    const summary = card.querySelector(".show-summary");
    const isVisible = summary.classList.toggle("is-visible");
    detailsButton.setAttribute("aria-expanded", String(isVisible));
    detailsButton.textContent = isVisible ? "Hide details" : "Details";
});

sortButton.addEventListener("click", () => {
    currentShows.sort((first, second) => {
        const firstRating = first.rating?.average ?? -1;
        const secondRating = second.rating?.average ?? -1;
        return secondRating - firstRating;
    });
    renderShows(currentShows);
});