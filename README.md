# Apartment Splat Viewer

An interactive 3D Gaussian Splat viewer built with React Three Fiber, featuring dual camera modes for exploring 3D scenes.

🔗 **Live Demo**: [https://willemhelmet.github.io/apartment-splat/](https://willemhelmet.github.io/apartment-splat/)

## Features

- **Dual Camera Modes**
  - **Orbit Mode**: Free camera rotation around the splat with mouse/touch controls
  - **FPS Mode**: First-person exploration with physics-based movement and collisions

- **Interactive Controls**
  - Camera mode toggle button (bottom-left)
  - FPS stats toggle button (bottom-right)
  - Mobile joystick controls (FPS mode only)

- **Keyboard Controls (FPS Mode)**
  - `W/↑` - Move forward
  - `S/↓` - Move backward
  - `A/←` - Move left
  - `D/→` - Move right
  - `Shift` - Sprint
  - Mouse - Look around (pointer lock)

## Tech Stack

- **React** + **TypeScript** + **Vite**
- **React Three Fiber** - 3D rendering with Three.js
- **@react-three/drei** - Useful helpers for R3F
- **@sparkjsdev/spark** - Gaussian Splat rendering
- **bvhecctrl** - Physics-based character controller for FPS mode
- **Tailwind CSS** - Styling
- **Leva** - Debug controls (development)

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development

The dev server runs at `http://localhost:5173/`

Hot Module Replacement (HMR) is enabled for instant updates during development.

## Deployment

The project is configured for deployment to GitHub Pages:

```bash
# Build and deploy to gh-pages branch
npm run deploy
```

The site will be available at `https://willemhelmet.github.io/apartment-splat/`

## Project Structure

```
src/
├── camera/
│   ├── OrbitCamera.tsx    # Orbit camera controls
│   ├── FPSCamera.tsx       # First-person camera
│   └── useCameraFollow.ts  # Camera follow hook
├── components/
│   ├── ui/                 # UI components (buttons)
│   └── spark/              # Gaussian Splat rendering
├── environment/
│   └── Colliders.tsx       # Physics collision geometry
├── player/
│   └── Player.tsx          # FPS character controller
├── splats/
│   ├── config.ts           # Splat configuration
│   ├── SplatScene.tsx      # Individual splat renderer
│   └── SplatGroup.tsx      # Splat group manager
├── App.tsx                 # Main app component
└── Scene.tsx               # 3D scene setup
```

## Adding New Splats

Edit `src/splats/config.ts`:

```typescript
export const SPLATS: SplatConfig[] = [
  {
    id: "my-splat",
    url: "/my-splat.spz",
    fileType: SplatFileType.SPZ,
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    scale: [1, 1, 1],
  },
];
```

Place your `.spz`, `.ply`, or `.splat` file in the `public/` directory.

## Camera Configuration

Adjust the initial orbit camera position in `src/camera/OrbitCamera.tsx`:

```typescript
const angle = 285;  // Y rotation in degrees
const radius = 6;   // Distance from target
const height = 3;   // Camera height
```

## License

MIT

## Acknowledgments

- [Spark.js](https://github.com/sparksuite/spark) - Gaussian Splat rendering
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) - React renderer for Three.js
- [bvhecctrl](https://github.com/pmndrs/ecctrl) - Physics character controller
