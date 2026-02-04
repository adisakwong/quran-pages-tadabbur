# Quran Page - Tajweed & Tadabbur Viewer

A premium, glassmorphism-styled web application for viewing Quran pages with Tajweed support and accompanying Tadabbur (reflection) content.

## ✨ Features

- **Dual Mode Viewing**: Switch seamlessy between **Mushaf** (Quran Page) and **Tadabbur** (Reflections) tabs.
- **Rich Aesthetics**: Modern dark theme with emerald accents, glassmorphism effects (`backdrop-filter`), and smooth transitions.
- **Responsive Design**: Optimized for both desktop and mobile devices.
- **Advanced Navigation**:
  - **Quick Jump**: Input page number directly.
  - **Slider**: Drag to navigate quickly through the Quran.
  - **Buttons**: Next (<) and Previous (>) navigation.
  - **Keyboard Shortcuts**: Use `Left Arrow` and `Right Arrow` keys to change pages.
- **Customizable Settings**: Configure image sources and file naming conventions directly from the UI.
- **Offline Capable Structure**: Built using pure HTML, CSS, and JavaScript.

## 🚀 Setup & Usage

### Running the App
Simply open the `index.html` file in any modern web browser (Edge, Chrome, Firefox, Safari). No server installation is required for basic functionality, though local PDF loading for Tadabbur may require a local server depending on browser security policies.

### File Structure
- `index.html`: The main application entry point.
- `style.css`: Contains all styling logic (Glassmorphism, responsive rules).
- `script.js`: Handles application logic (navigation, state management, settings, tab switching).
- `/tadabbur-pages`: Directory to store PDF files for the Tadabbur tab.
  - Files should be named `1.pdf`, `2.pdf`, etc., corresponding to the Quran page number.

## 📖 How to Use

### 1. Navigation
- **Header Controls**: Use the input box to type a page number (1-604) or use the slider to browse.
- **On-Screen Arrows**: Hover over the image (on desktop) or tap the sides (on mobile) to see navigation arrows.
- **Keyboard**: Press `Left` to go to the next page, `Right` to go to the previous page (RTL navigation logic).

### 2. Tab System
- **Mushaf Tab**: Displays the high-quality Tajweed Quran page.
- **Tadabbur Tab**: Displays the corresponding PDF reflection file for the current page from the `tadabbur-pages` folder.

### 3. Settings Configuration
Click the **Gear Icon** (⚙️) in the header to open settings:
- **Image URL Template**: Define where the app fetches images from.
  - Default: GitHib raw content.
  - Place `{id}` where the page number belongs.
- **Number Padding**: Adjust how page numbers are formatted in filenames.
  - *None*: `1.png` (Default)
  - *3 Digits*: `001.png`

## 🔧 Customization

### Adding Tadabbur Content
To add your own reflection notes or content:
1. Create PDF files for each page.
2. Name them exactly as the page number: `1.pdf`, `2.pdf`, `100.pdf`.
3. Place them in the `tadabbur-pages` folder.

### Changing Image Source
If you have local images or a different server:
1. Go to Settings.
2. Change the URL to your local path (e.g., `images/{id}.jpg`) or new server URL.

## 🤝 Credits
- **Design Inspiration**: Glassmorphism and Modern UI trends.
- **Quran Images**: Sourced from [QuranHub/quran-pages-images](https://github.com/QuranHub/quran-pages-images).
- **Fonts**: **Amiri** (Quranic/Arabic text) and **Outfit** (UI text) from Google Fonts.

---
*All Right Reserved, 2026*
