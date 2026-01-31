# Digital Photobooth

A React-based digital photobooth application that lets you take photos, apply different templates, and download a photo strip.

## Features

- **Live Camera Feed**: Access your webcam to take real-time photos
- **3-Photo Strips**: Capture up to 3 photos for your strip
- **Multiple Templates**: Choose from Classic, Modern, or Vintage styles
- **Download**: Save your completed photo strip as a PNG image

## Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (version 14 or higher)
- npm (comes with Node.js)

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm run dev
```

The app will open in your browser at `http://localhost:5173`

## Building for Production

To create a production build:
```bash
npm run build
```

The built files will be in the `dist` folder.

To preview the production build:
```bash
npm run preview
```

## How to Use

1. **Grant Camera Permission**: When you first open the app, your browser will ask for camera permission. Click "Allow" to proceed.

2. **Choose a Template**: Select one of three templates:
   - **Classic**: Traditional photo booth style with a gray background and borders
   - **Modern**: Clean, minimal design with white background
   - **Vintage**: Sepia-toned look with decorative borders

3. **Take Photos**: Click "Take Photo" to capture an image. You can take up to 3 photos.

4. **Download Your Strip**: Once you've taken 3 photos, click "Download Strip" to save your photo strip as a PNG file.

5. **Reset**: Click "Reset" to clear all photos and start over.

## Project Structure

```
src/
├── components/
│   ├── Camera.jsx          # Camera component with video feed and controls
│   ├── Camera.css
│   ├── PhotoStrip.jsx      # Photo strip display component
│   ├── PhotoStrip.css
│   ├── TemplateSelector.jsx # Template selection component
│   └── TemplateSelector.css
├── App.jsx                 # Main application component
├── App.css
├── main.jsx               # Application entry point
└── index.css              # Global styles
```

## Technologies Used

- **React**: UI library
- **Vite**: Build tool and development server
- **MediaDevices API**: For camera access
- **Canvas API**: For photo capture and processing

## Browser Compatibility

This app requires a modern browser with support for:
- getUserMedia API (for camera access)
- Canvas API
- ES6+ JavaScript features

Recommended browsers: Chrome, Firefox, Safari, Edge (latest versions)

## Troubleshooting

**Camera not working?**
- Ensure you've granted camera permissions in your browser
- Check that no other application is using your camera
- Try using HTTPS (some browsers require secure context for camera access)

**Can't download the strip?**
- Make sure you've taken all 3 photos
- Check your browser's download settings
- Ensure pop-ups are not blocked

## License

MIT
