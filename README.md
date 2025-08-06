# Personal Startpage

A modern, responsive startpage for web browsers and smartphones that allows you to organize your bookmarks into categorized collections. Perfect for replacing your browser's default new tab page or as a homepage on any device.

## Features

### 🔗 Link Management
- **Categorized Organization**: Group your links into custom categories
- **Easy Adding**: Simple forms to add new categories and links
- **Quick Editing**: Edit categories and links with a single click
- **Automatic Favicons**: Automatically fetches website favicons for visual appeal
- **Link Descriptions**: Add optional descriptions to your links

### 🎨 Customization
- **Category Colors**: Choose custom colors for each category
- **Font Awesome Icons**: Use any Font Awesome icon for categories
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, modern interface with smooth animations

### 🔍 Search Integration
- **Multiple Search Engines**: Built-in support for Google, DuckDuckGo, and Bing
- **Quick Search**: Search directly from the startpage
- **Keyboard Shortcuts**: Press Enter to search

### 💾 Data Management
- **Local Storage**: All data is stored locally in your browser
- **Export/Import**: Backup and restore your data as JSON files
- **Data Persistence**: Your categories and links are saved between sessions

## Getting Started

### Installation
1. Download or clone this repository
2. Open `index.html` in your web browser
3. Set it as your browser's homepage or new tab page

### Setting as Homepage

#### Chrome
1. Go to Settings → On startup
2. Select "Open a specific page or set of pages"
3. Add the path to your `index.html` file

#### Firefox
1. Go to Settings → Home
2. Set Homepage to "Custom URLs"
3. Enter the path to your `index.html` file

#### Safari
1. Go to Safari → Preferences → General
2. Set Homepage to the path of your `index.html` file

### Mobile Usage
- The startpage is fully responsive and works great on smartphones
- Add it to your mobile browser's bookmarks for quick access
- On iOS Safari, you can add it to your home screen as a web app

## Usage Guide

### Adding Your First Category
1. Click the "Add Category" button in the header
2. Enter a category name (e.g., "Social Media", "Work Tools", "News")
3. Optionally choose an icon from [Font Awesome](https://fontawesome.com/icons)
4. Pick a color for the category
5. Click "Save Category"

### Adding Links to Categories
1. Click the "+" button in any category header
2. Enter the link title and URL
3. Optionally add a description
4. Click "Save Link"

### Managing Your Data
- **Edit**: Click the edit icon on any category or link
- **Delete**: Click the trash icon to remove items
- **Export**: Use Settings → Export Data to backup your configuration
- **Import**: Use Settings → Import Data to restore from a backup file

### Search Functionality
- Type your search query in the search box
- Select your preferred search engine (Google, DuckDuckGo, or Bing)
- Press Enter or click the search button

## Customization

### Category Icons
Use any Font Awesome icon class for categories:
- `fas fa-globe` - Globe icon
- `fas fa-briefcase` - Briefcase icon
- `fas fa-newspaper` - Newspaper icon
- `fas fa-gamepad` - Gaming icon
- `fab fa-github` - GitHub icon

Visit [Font Awesome Icons](https://fontawesome.com/icons) for the complete list.

### Colors
Each category can have a custom color. The color picker in the category form allows you to choose any color you like.

## File Structure
```
startpage/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md           # This documentation
```

## Browser Compatibility
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile, etc.)

## Data Storage
All your data is stored locally in your browser using localStorage. This means:
- ✅ Your data stays private and never leaves your device
- ✅ No internet connection required after initial load
- ✅ Fast loading and instant access to your links
- ⚠️ Data is tied to the specific browser and device
- ⚠️ Clearing browser data will remove your startpage data

**Tip**: Regularly export your data as a backup!

## Troubleshooting

### Links not opening
- Make sure URLs include `http://` or `https://`
- The app automatically adds `https://` if no protocol is specified

### Favicons not loading
- Some websites block favicon requests from local files
- Favicons may take a moment to load
- If a favicon fails to load, it will be hidden automatically

### Data not saving
- Ensure your browser allows localStorage
- Check that you're not in private/incognito mode
- Some browser extensions may interfere with localStorage

### Mobile display issues
- The startpage is designed to be responsive
- Try refreshing the page if layout appears broken
- Ensure you're using a modern mobile browser

## Contributing
This is a simple, self-contained startpage. Feel free to modify the code to suit your needs:
- Edit `styles.css` to change the appearance
- Modify `script.js` to add new features
- Update `index.html` to change the structure

## License
This project is open source and available under the MIT License.
