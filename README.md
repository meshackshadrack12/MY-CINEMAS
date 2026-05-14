# CineSearch Movie App

CineSearch is a vanilla web application that lets users search and discover movies using the OMDB API.

## Features
- Search for movies by title
- View movie details including plot, ratings, and actors
- Fully responsive modern UI
- No heavy frameworks—built with vanilla HTML, CSS, and JS

## Setup

1. Get a free API key from the [OMDb API](https://www.omdbapi.com/)
2. Create a file named `config.js` in the project root directory with the following content:
   ```javascript
   const CONFIG = {
       API_KEY: 'YOUR_API_KEY_HERE'
   };
   ```
3. Open `index.html` in your browser.

## Sensitive Data
This project uses a `.gitignore` file to prevent committing `config.js` and other sensitive configuration files. Make sure you do not commit your API key.
