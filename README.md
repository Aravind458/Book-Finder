# 📚 Book Finder

A modern, responsive web application that helps you discover and explore books from millions of titles using the Open Library API.

## ✨ Features

- **🔍 Smart Search**: Search for books by title, author, or subject
- **📖 Book Information**: View detailed book information including covers, authors, and publication dates
- **❤️ Favorites System**: Save your favorite books locally with persistent storage
- **📱 Responsive Design**: Beautiful UI that works on all devices
- **🎨 Modern Interface**: Clean, intuitive design with smooth animations
- **📚 Rich Data**: Access to comprehensive book metadata from Open Library

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd book-finder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Open Library API** - Free book data and covers
- **Local Storage** - Persistent favorites storage

## 📱 How to Use

### Searching for Books

1. Enter your search query in the search bar
2. Press Enter or click the Search button
3. Browse through the search results
4. Click the heart icon to add/remove books from favorites

### Managing Favorites

- **Add to Favorites**: Click the white heart icon on any book card
- **Remove from Favorites**: Click the red heart icon to remove from favorites
- **View Favorites**: Your favorite books appear at the top of the page
- **Persistent Storage**: Favorites are automatically saved to your browser

### Book Information Displayed

- Book cover image (with fallback for missing covers)
- Title and author information
- Publication year
- Subject tags (up to 3 displayed)
- First sentence preview (when available)

## 🔧 API Integration

The application uses the [Open Library API](https://openlibrary.org/developers/api) to fetch book data:

- **Search Endpoint**: `https://openlibrary.org/search.json`
- **Cover Images**: `https://covers.openlibrary.org/b/id/{cover_id}-M.jpg`
- **Rate Limiting**: No API key required, but please be respectful of usage

## 🎨 Customization

### Styling

The application uses Tailwind CSS for styling. You can customize:

- Colors in `tailwind.config.js`
- Custom CSS in `src/App.css`
- Component styles in `src/index.css`

### Adding Features

The modular React component structure makes it easy to add new features:

- New search filters
- Additional book metadata
- Export functionality
- Reading lists
- Book recommendations

## 📁 Project Structure

```
src/
├── App.jsx          # Main application component
├── App.css          # Custom styles and utilities
├── index.css        # Tailwind CSS and base styles
├── main.jsx         # Application entry point
└── assets/          # Static assets
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Open Library](https://openlibrary.org/) for providing free book data
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [React](https://reactjs.org/) for the component library
- [Vite](https://vitejs.dev/) for the build tool

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](issues) page
2. Create a new issue with detailed information
3. Include your browser version and operating system

---

**Happy Reading! 📚✨**
