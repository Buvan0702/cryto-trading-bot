# Quantum Trader UI

A visually stunning, institutional-grade crypto trading interface built with React, Three.js, and Framer Motion.

## ✨ Features

- **3D Animated Background** - Particle field and wireframe geometry with Three.js
- **Glassmorphism Design** - Premium glass panels with depth and blur effects
- **Smooth Animations** - 60fps animations powered by Framer Motion
- **Real-time Activity Log** - Terminal-style feed with auto-scroll
- **Advanced Order Types** - Market, Limit, and Stop-Limit orders
- **Responsive Design** - Works on all screen sizes
- **Dark Mode** - Institutional-grade dark theme with neon accents

## 🎨 Design System

### Color Palette
- **Background**: `#0B0E14` (Deep void)
- **Neon Cyan**: `#00F0FF` (Primary accent)
- **Neon Violet**: `#9D4EDD` (Secondary accent)
- **Neon Lime**: `#39FF14` (Success states)

### Typography
- **Sans**: Inter (UI text)
- **Mono**: JetBrains Mono (Terminal/data)

### Effects
- Glassmorphism with 20px blur
- Neon glow shadows
- Smooth hover transitions
- Micro-interactions on all elements

## 🚀 Quick Start

### Install Dependencies

```bash
cd trading-ui
npm install
```

### Run Development Server

```bash
npm run dev
```

Open http://localhost:3000

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
trading-ui/
├── src/
│   ├── components/
│   │   ├── three/
│   │   │   └── ThreeBackground.jsx    # 3D particle background
│   │   ├── ui/
│   │   │   └── index.jsx              # Reusable UI components
│   │   ├── TradingPanel.jsx           # Main trading interface
│   │   └── ActivityLog.jsx            # Terminal-style log
│   ├── styles/
│   │   └── globals.css                # Global styles + Tailwind
│   ├── App.jsx                        # Main app component
│   └── main.jsx                       # Entry point
├── public/
├── index.html
├── package.json
├── tailwind.config.js                 # Design tokens
├── vite.config.js
└── README.md
```

## 🎯 Components

### ThreeBackground
Renders animated 3D particle field with:
- 5000 animated particles
- Rotating wireframe geometry
- Mouse-reactive camera
- Gradient overlay

### TradingPanel
Main order placement interface with:
- BUY/SELL animated toggle
- Order type selector (Market/Limit/Stop-Limit)
- Quantity slider with glow effect
- Dynamic price inputs
- Order summary
- Success/error animations

### ActivityLog
Terminal-inspired activity feed with:
- Auto-scrolling
- Color-coded log types
- Fade-in animations
- Timestamp display

### UI Components
Reusable primitives:
- **GlassCard**: Glass morphism card with hover
- **Button**: Animated button with variants
- **Input**: Glass input with focus effects
- **Toggle**: Animated BUY/SELL toggle
- **Slider**: Range slider with glow
- **StatCard**: Metric display cards

## 🔧 Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **TailwindCSS** - Utility-first styling
- **Three.js** - 3D graphics
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Three.js helpers
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

## 🎨 Customization

### Changing Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  neon: {
    cyan: { DEFAULT: '#00F0FF' },
    violet: { DEFAULT: '#9D4EDD' },
    lime: { DEFAULT: '#39FF14' }
  }
}
```

### Adjusting Animations

Modify Framer Motion props in components:

```javascript
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.6 }}
>
```

### Three.js Background

Edit `ThreeBackground.jsx`:
- Particle count in `ParticleField`
- Geometry type in `WireframeGeometry`
- Camera position in `<Canvas>`

## 🔌 Connecting to Python Bot

To integrate with the Python trading bot:

1. **Install Python dependencies** (in main directory):
```bash
pip install fastapi uvicorn
```

2. **Create API wrapper** (`api_server.py`):
```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from bot import BasicBot

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/orders")
async def place_order(order: dict):
    bot = BasicBot(api_key, api_secret)
    # Place order logic
    return {"status": "success"}
```

3. **Update frontend** (`TradingPanel.jsx`):
```javascript
const handleSubmit = async () => {
  const response = await fetch('http://localhost:8000/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order)
  })
  const data = await response.json()
  // Handle response
}
```

## 📊 Performance

- **60fps animations** with hardware acceleration
- **Optimized Three.js** rendering (low poly count)
- **Lazy loading** for heavy components
- **Debounced** input handlers
- **RequestAnimationFrame** for smooth animations

## 🎯 Best Practices

- All animations use GPU acceleration
- Three.js canvas runs in background thread
- Minimal re-renders with React.memo
- Proper cleanup of Three.js resources
- Accessible keyboard navigation

## 🚨 Important Notes

- This UI is for **demonstration purposes only**
- Uses **Binance Futures Testnet** (test funds)
- Not connected to real trading by default
- Requires Python bot backend for actual trading

## 📸 Screenshots

### Main Trading Interface
- Glassmorphism panels floating over 3D background
- Neon accents and smooth animations
- Clear visual hierarchy

### Order Placement
- Animated BUY/SELL toggle
- Dynamic input fields based on order type
- Real-time order summary

### Activity Log
- Terminal-style interface
- Color-coded events
- Auto-scrolling feed

## 🎓 Learning Resources

- [Three.js Fundamentals](https://threejs.org/manual/)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [TailwindCSS](https://tailwindcss.com/docs)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)

## 📄 License

Created for hiring assignment - Educational purposes

---

**Built with premium design principles and institutional-grade standards.**
