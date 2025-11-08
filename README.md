# Belajar Fundamental Front-End Web Development - Submission Proyek Pertama

This repository contains the first project submission for the "Belajar Fundamental Front-End Web Development" course on Dicoding. It implements a Notes App using Web Components, demonstrating fundamental front-end concepts including component-based architecture, local storage, and responsive design.

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [Technologies Used](#technologies-used)
- [Web Components](#web-components)
- [Data Persistence](#data-persistence)
- [Styling](#styling)
- [Responsive Design](#responsive-design)
- [Browser Support](#browser-support)
- [License](#license)

## Features

- **Notes Management**: Create, read, update, and delete notes
- **Color Coding**: Assign priority colors to notes (Normal, Info, High, Medium)
- **Real-time Validation**: Form validation with instant feedback
- **Local Storage**: Persistent data storage in browser
- **Statistics**: Display total notes and recent notes count
- **Responsive Design**: Mobile-friendly interface
- **Web Components**: Custom elements for modular architecture
- **Dummy Data**: Pre-loaded sample notes for demonstration

## Prerequisites

- Modern web browser with ES6 support
- No server or build tools required (runs directly in browser)

## Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/rakasatriaefendi/Belajar-Fundamental-Front-End-Web-Development-Submission-Proyek-Pertama.git
   cd Belajar-Fundamental-Front-End-Web-Development-Submission-Proyek-Pertama/Proyek-Pertama
   ```

2. Open `index.html` in your web browser.

## Running the Application

Simply open the `index.html` file in any modern web browser. The application runs entirely in the browser without requiring a server.

## Project Structure

```
Belajar-Fundamental-Front-End-Web-Development-Submission-Proyek-Pertama/
├── Proyek-Pertama/
│   ├── index.html              # Main HTML file with Web Component templates
│   ├── app.js                  # Main application logic and Web Components
│   ├── style.css               # Main stylesheet
│   ├── notes-app.zip           # Submission archive
│   └── notes-app-old.zip       # Previous submission archive
└── README.md                   # This file
```

## Technologies Used

- **HTML5**: Semantic markup with templates for Web Components
- **CSS3**: Modern styling with CSS variables, gradients, and responsive design
- **JavaScript (ES6)**: Modern JavaScript with classes, arrow functions, and template literals
- **Web Components**: Custom elements with Shadow DOM
- **Local Storage API**: Browser-based data persistence

## Web Components

The application uses custom Web Components for modular architecture:

- **`<app-bar>`**: Application header with title, subtitle, and live clock
- **`<note-form>`**: Form for creating new notes with validation and color selection
- **`<note-card>`**: Individual note display with edit and delete actions
- **`<note-list>`**: Grid container for displaying all notes

Each component uses Shadow DOM for style encapsulation and custom attributes for data binding.

## Data Persistence

- **Local Storage**: Notes are stored in the browser's local storage
- **Dummy Data**: 15 pre-loaded sample notes for initial demonstration
- **Automatic Persistence**: Changes are automatically saved to local storage

## Styling

- **Dark Theme**: Modern dark color scheme with gradients
- **CSS Variables**: Consistent theming with custom properties
- **Responsive Grid**: Flexible layout that adapts to screen size
- **Glass Morphism**: Subtle transparency effects
- **Hover Effects**: Interactive feedback on elements

## Responsive Design

- **Desktop**: Two-column layout with sidebar form
- **Mobile**: Single-column layout with stacked elements
- **Adaptive Grid**: Notes grid that adjusts to container width
- **Touch-Friendly**: Appropriate sizing for mobile interaction

## Submission Criteria Met

This project fulfills all the required submission criteria for the first project:

- ✅ Web Components implementation
- ✅ Custom elements with Shadow DOM
- ✅ Component-based architecture
- ✅ Local storage for data persistence
- ✅ Responsive design
- ✅ Real-time form validation
- ✅ Color-coded notes
- ✅ Statistics display
- ✅ Modern JavaScript (ES6+)
- ✅ Clean, organized code structure

## Usage

1. **Creating Notes**: Fill the form in the left panel with title, content, and select a color
2. **Viewing Notes**: Notes appear in the main grid area, sorted by creation date (newest first)
3. **Editing Notes**: Click the edit button (✏️) on any note card
4. **Deleting Notes**: Click the delete button (🗑️) on any note card
5. **Statistics**: View total and recent note counts in the sidebar

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## Data Structure

Each note contains:
```javascript
{
  id: "unique-id",
  title: "Note Title",
  body: "Note Content",
  color: "#hex-color",
  created: timestamp
}
```

## Development Notes

- The application uses a simple in-memory state management with local storage persistence
- Web Components provide encapsulation and reusability
- CSS uses modern features like CSS Grid and Flexbox
- The design follows a mobile-first responsive approach

## License

This project is part of a learning course and is not licensed for commercial use.

## Acknowledgments

- Dicoding Academy for the comprehensive course content
- Web Components community for modern web standards
- All the instructors and mentors who contributed to the course content
