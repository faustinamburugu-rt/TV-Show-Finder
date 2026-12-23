# TV Show Finder

A responsive TV show search app that uses the [TVmaze API](https://www.tvmaze.com/api) to find series and display their posters and details.

## Features

- Search TV shows by name.
- View posters, genres, first-air year, and ratings.
- Get a result count and sort results by rating.
- Expand each card to read a plain-text summary.
- See helpful loading, empty-search, no-results, and connection-error messages.
- View fallback text when a poster or rating is unavailable.

## Run the app

Open `index.html` in a browser, or use the VS Code Live Server extension to serve the project locally. Searching requires an internet connection to reach TVmaze.

## Screenshot

![TV Show Finder app screenshot](./screenshots/app-screenshot.png)

## Wireframe

[View the TV Show Finder wireframe in Figma](https://www.figma.com/design/uTdl4ZghACpQSml1WHyrYX/Tv-show-finder-wireframe?node-id=0-1&t=F7gnabpc0IWkbG2B-1)

## What I learned

- How to fetch API data with `async`/`await` and handle errors with `try`/`catch`.
- How to create and append DOM elements without using `innerHTML`.
- How to handle missing API fields and display useful empty and error states.
- How to use event delegation, `classList.toggle()`, and array sorting.
- How to make a page responsive with CSS Grid and media queries.
