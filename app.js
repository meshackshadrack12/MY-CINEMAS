// Configuration
const API_KEY = (typeof CONFIG !== 'undefined') ? CONFIG.API_KEY : 'YOUR_API_KEY_HERE'; 
const BASE_URL = 'https://www.omdbapi.com/';

// DOM Elements
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const welcomeMessage = document.getElementById('welcome-message');
const loadingSpinner = document.getElementById('loading-spinner');
const movieGallery = document.getElementById('movie-gallery');
const errorMessage = document.getElementById('error-message');
const errorText = document.getElementById('error-text');

const modal = document.getElementById('movie-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalBody = document.getElementById('modal-body');

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

closeModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Search functionality
async function handleSearch() {
    const query = searchInput.value.trim();
    if (!query) return;

    if (API_KEY === 'YOUR_API_KEY_HERE') {
        showError('Please create a config.js file with your API key or set it directly in app.js.');
        return;
    }

    showLoading();

    try {
        const response = await fetch(`${BASE_URL}?s=${encodeURIComponent(query)}&apikey=${API_KEY}`);
        const data = await response.json();

        if (data.Response === 'True') {
            renderMovies(data.Search);
        } else {
            showError(data.Error);
        }
    } catch (error) {
        showError('Failed to fetch movies. Check your network connection.');
    }
}

// UI State Management
function showLoading() {
    welcomeMessage.classList.add('hidden');
    errorMessage.classList.add('hidden');
    movieGallery.classList.add('hidden');
    loadingSpinner.classList.remove('hidden');
}

function showError(msg) {
    loadingSpinner.classList.add('hidden');
    movieGallery.classList.add('hidden');
    errorText.textContent = msg;
    errorMessage.classList.remove('hidden');
}

// Render Movies via DOM Manipulation
function renderMovies(movies) {
    loadingSpinner.classList.add('hidden');
    movieGallery.innerHTML = ''; // Clear previous results

    movies.forEach(movie => {
        // Create elements dynamically
        const card = document.createElement('div');
        card.classList.add('movie-card');
        card.dataset.id = movie.imdbID;

        const posterContainer = document.createElement('div');
        posterContainer.classList.add('movie-poster-container');

        const posterImg = document.createElement('img');
        posterImg.classList.add('movie-poster');
        posterImg.src = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450.png?text=No+Poster';
        posterImg.alt = `${movie.Title} Poster`;
        posterImg.loading = 'lazy';

        const infoDiv = document.createElement('div');
        infoDiv.classList.add('movie-info');

        const titleSpan = document.createElement('h3');
        titleSpan.classList.add('movie-title');
        titleSpan.textContent = movie.Title;

        const yearSpan = document.createElement('span');
        yearSpan.classList.add('movie-year');
        yearSpan.textContent = movie.Year;

        // Assemble card
        posterContainer.appendChild(posterImg);
        infoDiv.appendChild(titleSpan);
        infoDiv.appendChild(yearSpan);
        card.appendChild(posterContainer);
        card.appendChild(infoDiv);

        // Click event for modal
        card.addEventListener('click', () => fetchMovieDetails(movie.imdbID));

        // Inject to DOM
        movieGallery.appendChild(card);
    });

    movieGallery.classList.remove('hidden');
}

// Fetch and show Details
async function fetchMovieDetails(id) {
    try {
        const response = await fetch(`${BASE_URL}?i=${id}&plot=full&apikey=${API_KEY}`);
        const data = await response.json();

        if (data.Response === 'True') {
            renderModal(data);
            openModal();
        }
    } catch (error) {
        console.error('Error fetching details:', error);
    }
}

// Render Modal Details using template literals
function renderModal(movie) {
    const posterSrc = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450.png?text=No+Poster';
    
    modalBody.innerHTML = `
        <img src="${posterSrc}" alt="${movie.Title}" class="modal-poster">
        <div class="modal-info">
            <h2 class="modal-title">${movie.Title}</h2>
            <div class="modal-meta">
                <span class="badge">${movie.Year}</span>
                <span class="badge">${movie.Rated}</span>
                <span class="badge">${movie.Runtime}</span>
                <span class="rating">${movie.imdbRating}</span>
            </div>
            <div class="modal-plot">
                <p>${movie.Plot}</p>
            </div>
            <div class="modal-details">
                <p><strong>Director:</strong> ${movie.Director}</p>
                <p><strong>Actors:</strong> ${movie.Actors}</p>
                <p><strong>Genre:</strong> ${movie.Genre}</p>
                <p><strong>Released:</strong> ${movie.Released}</p>
            </div>
        </div>
    `;
}

// Modal Toggle Logic
function openModal() {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
}
