# Virtual Library Catalog

## Overview

This project is a minimalist virtual library catalog web application that allows users to browse, search, and explore a curated collection of books. The application provides an elegant and clean interface for discovering literature with features including book search, genre filtering, sorting options, and detailed book information display through modal interactions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Single Page Application (SPA)**: Built with vanilla HTML, CSS, and JavaScript without any frontend frameworks
- **Component-based Structure**: Modular JavaScript functions handle different UI sections (hero, catalog, modal views)
- **Responsive Design**: Mobile-first approach using CSS Grid and Flexbox for layout management
- **State Management**: Simple global variables manage application state (booksData, filteredBooks, currentSection)

### Data Management
- **Static JSON Data Source**: Book information stored in a local `data.json` file containing structured book metadata
- **Client-side Data Processing**: All filtering, searching, and sorting operations performed in the browser
- **In-memory Caching**: Books data loaded once and cached in memory for fast interactions

### User Interface Design
- **Minimalist Design System**: Custom CSS variables for consistent theming and typography
- **Interactive Elements**: Search functionality with debounced input, dropdown filters, and modal overlays
- **Navigation System**: Section-based navigation with active state management
- **Visual Feedback**: Hover states, transitions, and loading indicators for better user experience

### Search and Filter System
- **Real-time Search**: Debounced text search across book titles, authors, and descriptions
- **Multi-criteria Filtering**: Genre-based filtering with dynamic population from data
- **Sorting Options**: Multiple sort criteria (title, author, year, pages) with ascending/descending options
- **No Results Handling**: Graceful error states when filters return empty results

## External Dependencies

### Content Delivery Networks (CDNs)
- **Google Fonts**: Inter font family for typography
- **Font Awesome**: Icon library for UI elements and visual indicators

### Third-party Services
- **Pixabay**: External image hosting for book cover images
- **Static Web Hosting**: Application designed for deployment on static hosting platforms

### Browser APIs
- **Fetch API**: For loading JSON data
- **DOM API**: For dynamic content manipulation and event handling
- **CSS Custom Properties**: For theming and responsive design variables