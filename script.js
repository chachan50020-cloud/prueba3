// Global variables
let booksData = [];
let filteredBooks = [];
let currentSection = 'home';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const genreFilter = document.getElementById('genreFilter');
const sortFilter = document.getElementById('sortFilter');
const booksGrid = document.getElementById('booksGrid');
const noResults = document.getElementById('noResults');
const bookModal = document.getElementById('bookModal');
const modalBody = document.getElementById('modalBody');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadBooksData();
    setupEventListeners();
    showSection('home');
});

// Load books data from JSON
async function loadBooksData() {
    try {
        const response = await fetch('data.json');
        booksData = await response.json();
        filteredBooks = [...booksData];
        populateGenreFilter();
        renderBooks();
    } catch (error) {
        console.error('Error loading books data:', error);
        showErrorState();
    }
}

// Setup event listeners
function setupEventListeners() {
    // Search input
    searchInput.addEventListener('input', debounce(handleSearch, 300));
    
    // Filter selects
    genreFilter.addEventListener('change', handleFilters);
    sortFilter.addEventListener('change', handleFilters);
    
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            showSection(section);
        });
    });
    
    // Modal close events
    bookModal.addEventListener('click', function(e) {
        if (e.target === bookModal) {
            closeModal();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Navigation function
function showSection(sectionName) {
    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionName) {
            link.classList.add('active');
        }
    });
    
    // Hide all sections
    document.querySelectorAll('#home, #catalog, #about').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionName;
        
        // If showing catalog, ensure books are rendered
        if (sectionName === 'catalog' && booksData.length > 0) {
            renderBooks();
        }
    }
}

// Populate genre filter with unique genres
function populateGenreFilter() {
    const genres = [...new Set(booksData.map(book => book.genre))].sort();
    
    // Clear existing options except "All genres"
    genreFilter.innerHTML = '<option value="">Todos los géneros</option>';
    
    genres.forEach(genre => {
        const option = document.createElement('option');
        option.value = genre;
        option.textContent = genre;
        genreFilter.appendChild(option);
    });
}

// Handle search functionality
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    filteredBooks = booksData.filter(book => {
        return book.title.toLowerCase().includes(searchTerm) ||
               book.author.toLowerCase().includes(searchTerm) ||
               book.genre.toLowerCase().includes(searchTerm);
    });
    
    applyFiltersAndSort();
    renderBooks();
}

// Handle filters and sorting
function handleFilters() {
    applyFiltersAndSort();
    renderBooks();
}

// Apply filters and sorting to the books
function applyFiltersAndSort() {
    let books = [...filteredBooks];
    
    // Apply genre filter
    const selectedGenre = genreFilter.value;
    if (selectedGenre) {
        books = books.filter(book => book.genre === selectedGenre);
    }
    
    // Apply sorting
    const sortBy = sortFilter.value;
    books.sort((a, b) => {
        switch (sortBy) {
            case 'title':
                return a.title.localeCompare(b.title);
            case 'author':
                return a.author.localeCompare(b.author);
            case 'year':
                return b.year - a.year; // Newest first
            default:
                return 0;
        }
    });
    
    filteredBooks = books;
}

// Render books in the grid
function renderBooks() {
    if (filteredBooks.length === 0) {
        booksGrid.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }
    
    booksGrid.style.display = 'grid';
    noResults.style.display = 'none';
    
    booksGrid.innerHTML = filteredBooks.map(book => `
        <div class="book-card" onclick="openBookModal(${book.id})">
            <img src="${book.cover}" alt="${book.title}" class="book-cover" 
                 onerror="this.src='https://pixabay.com/get/gfc6eec11a0eb18389fccde05435d68256fab37da47ec00d873d2ca77f364e06795d5b6dd702c68e61baca04a06abed56eda558b3c938a437af8a8a2c861896d3_1280.jpg'">
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">por ${book.author}</p>
                <span class="book-genre">${book.genre}</span>
                <p class="book-year">${book.year}</p>
            </div>
        </div>
    `).join('');
}

// Open book modal with details
function openBookModal(bookId) {
    const book = booksData.find(b => b.id === bookId);
    if (!book) return;
    
    modalBody.innerHTML = `
        <img src="${book.cover}" alt="${book.title}" class="modal-book-cover"
             onerror="this.src='https://pixabay.com/get/gfc6eec11a0eb18389fccde05435d68256fab37da47ec00d873d2ca77f364e06795d5b6dd702c68e61baca04a06abed56eda558b3c938a437af8a8a2c861896d3_1280.jpg'">
        <h2 class="modal-book-title">${book.title}</h2>
        <p class="modal-book-author">por ${book.author}</p>
        
        <div class="modal-book-details">
            <strong>Género:</strong> <span>${book.genre}</span>
            <strong>Año:</strong> <span>${book.year}</span>
            <strong>Páginas:</strong> <span>${book.pages}</span>
            <strong>Editorial:</strong> <span>${book.publisher}</span>
            <strong>ISBN:</strong> <span>${book.isbn}</span>
            <strong>Idioma:</strong> <span>${book.language}</span>
        </div>
        
        <div class="modal-book-description">
            <p>${book.description}</p>
        </div>
    `;
    
    bookModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    bookModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Show error state when data loading fails
function showErrorState() {
    booksGrid.innerHTML = `
        <div class="error-state" style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--color-tertiary);">
            <i class="fas fa-exclamation-triangle" style="font-size: 3rem; margin-bottom: 20px; opacity: 0.5;"></i>
            <h3 style="font-size: 1.5rem; margin-bottom: 10px; color: var(--color-secondary);">Error al cargar el catálogo</h3>
            <p>No se pudieron cargar los libros. Por favor, intenta recargar la página.</p>
            <button onclick="location.reload()" style="margin-top: 20px; padding: 12px 24px; background: var(--color-primary); color: white; border: none; border-radius: var(--radius); cursor: pointer;">
                Recargar página
            </button>
        </div>
    `;
}

// Utility function: Debounce
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth scrolling for hero CTA button
function scrollToCatalog() {
    showSection('catalog');
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Additional utility functions
function resetFilters() {
    searchInput.value = '';
    genreFilter.value = '';
    sortFilter.value = 'title';
    filteredBooks = [...booksData];
    renderBooks();
}

// Handle window resize for responsive behavior
window.addEventListener('resize', debounce(() => {
    // Adjust modal positioning if needed
    if (bookModal.classList.contains('active')) {
        // Modal responsive adjustments can be added here
    }
}, 100));

// Export functions for global access
window.showSection = showSection;
window.openBookModal = openBookModal;
window.closeModal = closeModal;
window.scrollToCatalog = scrollToCatalog;
window.resetFilters = resetFilters;
