# Factory Cat Meme Generator

A production-ready web app for creating hilarious "factory cat" memes with a powerful canvas editor, speech bubbles, and local gallery storage.

## Features

- **Canvas Editor**: 1024x1024 canvas with draggable elements
- **Speech Bubble**: White rounded rectangle with drop shadow and triangle tail
- **Factory Label**: Customizable text with outline/shadow for readability
- **Custom Images**: Upload your own background and cat images
- **High-Quality Export**: Download 2048x2048 PNG images (2x pixel ratio)
- **Local Gallery**: Save memes to IndexedDB and access them anytime
- **Responsive UI**: Works on desktop and mobile devices

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [react-konva](https://konvajs.org/docs/react/) for canvas manipulation
- [idb-keyval](https://github.com/jakearchibald/idb-keyval) for IndexedDB storage

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Add template images** (required):
   - Place your factory background image at: `public/templates/factory-bg.jpg`
   - Place your cat image (with transparent background) at: `public/templates/cat.png`

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with global styles
│   ├── page.tsx            # Landing page
│   ├── create/page.tsx     # Meme editor page
│   └── gallery/page.tsx    # Gallery page
├── components/
│   ├── MemeEditor.tsx      # Konva canvas with all layers
│   ├── ControlsPanel.tsx   # Editor controls sidebar
│   ├── GalleryGrid.tsx     # Saved memes grid
│   └── Modal.tsx           # Reusable modal component
├── lib/
│   ├── templates.ts        # Template definitions & defaults
│   ├── storage.ts          # IndexedDB helpers
│   └── export.ts           # PNG export utilities
└── public/templates/
    ├── factory-bg.jpg      # (User-provided)
    └── cat.png             # (User-provided)
```

## Usage

1. **Create a Meme**:
   - Navigate to the `/create` page
   - Edit the speech bubble and factory label text
   - Drag elements to reposition them
   - Customize fonts, sizes, and colors
   - Upload custom background or cat images

2. **Export**:
   - Click "Download PNG" to save the meme to your device
   - The export is 2048x2048 pixels for crisp quality

3. **Save to Gallery**:
   - Click "Save to Gallery" to store the meme locally
   - View saved memes in the `/gallery` page
   - Download or delete saved memes from the gallery

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## License

MIT
