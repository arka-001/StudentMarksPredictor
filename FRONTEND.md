# Frontend Documentation

## Overview

The Student Marks Predictor frontend is a modern, interactive single-page application (SPA) built with vanilla JavaScript, HTML5, and CSS3. It features advanced animations, 3D visualizations, and a premium glass-morphism design.

## Tech Stack

### Core Technologies
- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with animations, gradients, and glassmorphism
- **Vanilla JavaScript (ES6+)**: No framework dependencies for maximum performance

### Libraries & Frameworks
- **Chart.js**: 2D scatter plot visualization
- **Three.js**: Interactive 3D data visualization
- **AOS (Animate On Scroll)**: Scroll-triggered animations
- **Anime.js**: Micro-interactions and UI animations
- **SweetAlert2**: Beautiful modal dialogs and notifications

## Project Structure

```
frontend/
├── index.html              # Main HTML file (SPA)
├── static/
│   ├── css/
│   │   └── styles.css     # All styles, animations, and themes
│   └── js/
│       ├── app.js         # Core application logic
│       ├── animations.js   # Animation initialization & helpers
│       └── threejs-viz.js # 3D visualization module
```

## Architecture

### Page Structure

The application uses a **tab-based navigation** system with two main panels:

1. **Predictor Panel** (`#predict-panel`)
   - Input form for predictions
   - Result display with gauge visualization
   - 2D Chart.js scatter plot
   - 3D Three.js interactive visualization

2. **Training Data Panel** (`#data-panel`)
   - Form to add new training data
   - Action buttons (Reset/Clear)
   - Statistics cards
   - Category distribution
   - Data table with CRUD operations

### State Management

State is managed through:
- DOM manipulation for UI updates
- API calls to Django backend for data persistence
- Local variables in JavaScript modules

## Components

### 1. Input Form (`#predict-form`)
**Purpose**: Collect student data for prediction

**Fields**:
- Study Hours (0-24, step 0.5)
- Attendance (0-100%)
- Assignments Completed (integer)

**Validation**: HTML5 form validation + custom checks

**Submission**: 
```javascript
POST /api/predict/
Body: { study_hours, attendance, assignments_completed }
```

### 2. Result Display (`#result-card`)
**Features**:
- Semi-circular gauge visualization
- Animated fill based on predicted score
- Color-coded text (green/yellow/red)
- Fade-in animation on reveal

**CSS Classes**:
- `.gauge-fill`: Animated arc fill
- `.gauge-cover`: Center circle with score
- `#predicted-score`: Dynamic text

### 3. 2D Scatter Plot (`#performanceChart`)
**Library**: Chart.js

**Data Points**:
- Blue dots: Training data
- Pink dot: User's prediction
- X-axis: Study hours
- Y-axis: Marks

### 4. 3D Visualization (`#threejs-container`)
**Library**: Three.js

**Features**:
- **Orbital Camera Controls**:
  - Left-drag: Rotate view
  - Right-drag: Pan scene
  - Scroll: Zoom in/out
- **Data Representation**:
  - Spheres: Student records
  - Color-coded by performance (green/yellow/red)
  - Larger pink sphere: User prediction
  - Glowing ring around prediction
- **Interactive**:
  - Click spheres for details
  - Pulsing animation
  - Reset view button

**Axes**:
- X: Study Hours
- Y: Marks (height)
- Z: Attendance

### 5. Training Data Table
**Features**:
- Sortable columns
- Category badges
- Delete buttons per row
- Skeleton loaders while loading

**CRUD Operations**:
```javascript
GET    /api/training-data/     # Load all
POST   /api/add-data/          # Add new
DELETE /api/delete-data/:id/   # Delete one
DELETE /api/clear-data/        # Delete all
POST   /api/reset-defaults/    # Reset to defaults
```

### 6. Statistics Cards
**Displays**:
- Total records count
- Average marks
- Average study hours
- Category distribution (Advanced/Intermediate/Basic)

**Update Trigger**: After any data modification

## Animations

### 1. Gradient Animations

#### Body Background
```css
@keyframes gradientShift {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
}
```
**Colors**: Dark blue/indigo shifting gradient

#### Title Text
```css
@keyframes gradientText {
    0%, 100% { background-position: 0%; }
    50% { background-position: 100%; }
}
```
**Effect**: Rainbow flowing text

#### CTA Buttons
```css
@keyframes gradientButton {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
}  
```
**Effect**: Multi-color wave

### 2. AOS (Animate On Scroll)

**Configuration**:
```javascript
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: false,
    mirror: true,
    offset: 100
});
```

**Applied To**:
- Header: `fade-down`
- Title: `fade-right`
- Navigation: `fade-left`
- Cards: `zoom-in` with stagger delays

### 3. Anime.js Micro-interactions

#### Button Hover
```javascript
anime({
    targets: btn,
    scale: 1.05,
    duration: 300,
    easing: 'easeOutElastic(1, .6)'
});
```

#### Button Click
```javascript
anime({
    targets: btn,
    scale: [1, 0.95, 1],
    duration: 400,
    easing: 'spring(1, 80, 10, 0)'
});
```

#### Result Card Reveal
```javascript
anime({
    targets: resultCard,
    opacity: [0, 1],
    translateY: [-30, 0],
    scale: [0.9, 1],
    duration: 800,
    easing: 'easeOutElastic(1, .8)'
});
```

### 4. Skeleton Loaders

**Animation**:
```css
@keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
}
```

**Applied To**:
- Stat cards (on initial load)
- Table rows (while fetching)
- 3D container (until first render)

## Styling

### Design System

#### Colors
```css
--bg-dark: #0f172a;
--bg-card: rgba(15, 23, 42, 0.7);
--accent: #6366f1;
--success: #22c55e;
--warning: #eab308;
--danger: #ef4444;
--text-primary: #f1f5f9;
--text-gray: #94a3b8;
```

#### Glassmorphism
```css
.glass {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
}
```

#### Shadows
- Subtle box-shadow for depth
- Neon glow on focus/hover
- Elevated cards on interaction

### Typography
- **Font**: Outfit (Google Fonts)
- **Weights**: 300 (light), 400 (regular), 600 (semibold), 700 (bold)
- **Hierarchy**: Clear size scaling for h1-h4

### Responsive Design
- Fluid layouts with flexbox/grid
- Mobile-first approach  
- Breakpoints at common device widths
- Touch-friendly tap targets

## 3D Visualization Deep Dive

### Scene Setup
```javascript
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0f172a);
scene.fog = new THREE.Fog(0x0f172a, 20, 50);
```

### Camera Configuration
```javascript
const camera = new THREE.PerspectiveCamera(60, width/height, 0.1, 100);
camera.position.set(12, 10, 12);
```

### Lighting
- **Ambient**: `0xffffff` at 0.5 intensity
- **Point Light 1**: Blue-ish (`0x6366f1`) at (10, 10, 10)
- **Point Light 2**: Pink (`0xec4899`) at (-10, 5, -10)

### Data Mapping
```javascript
const x = (study_hours - 5) * 1.5;      // Center around 5 hours
const y = (marks - 50) * 0.08;           // Marks as height
const z = (attendance - 75) * 0.1;       // Center around 75%
```

### Materials
```javascript
new THREE.MeshStandardMaterial({
    color: categoryColor,
    emissive: categoryColor,
    emissiveIntensity: 0.2,
    metalness: 0.5,
    roughness: 0.3
});
```

### Controls Implementation

#### Orbital Rotation (Left-Click)
- Rotates camera around target point (0,0,0)
- Horizontal: Y-axis rotation
- Vertical: X-axis rotation with flip prevention

#### Panning (Right-Click)
- Moves both camera and target together
- Uses camera's local right and up vectors
- Maintains view orientation

#### Zooming (Scroll)
- Distance-based (5 to 50 units)
- Smooth interpolation
- Prevents page scroll when over canvas

### Reset View Function
```javascript
function resetCamera3D() {
    // Smooth 1-second animation back to initial position
    const targetPos = new THREE.Vector3(12, 10, 12);
    // Ease-out cubic interpolation
}
```

## Performance Optimizations

1. **Lazy Loading**: 3D scene only initializes on first prediction
2. **RAF Animation Loop**: Efficient rendering loop
3. **Event Debouncing**: Scroll events optimized
4. **Skeleton Loaders**: Perceived performance improvement
5. **GPU Acceleration**: `transform` and `opacity` for animations
6. **Minimal Reflows**: Batch DOM updates

## Browser Compatibility

### Supported Browsers
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

### Required Features
- ES6+ JavaScript
- CSS Grid & Flexbox
- Canvas API
- WebGL (for Three.js)
- CSS Custom Properties

## API Integration

### Endpoints Used

```javascript
GET  /api/stats/              // Statistics
GET  /api/training-data/      // All training data
POST /api/predict/            // Make prediction
POST /api/add-data/           // Add training record
POST /api/reset-defaults/     // Reset to defaults
DELETE /api/clear-data/       // Clear all data
DELETE /api/delete-data/:id/  // Delete specific record
```

### Error Handling
- Network errors: SweetAlert2 error dialog
- Validation errors: Inline form feedback
- Server errors: Toast notifications
- Fallback UI for insufficient data

## Future Enhancements

- [ ] Dark/Light theme toggle
- [ ] Export data as CSV/JSON
- [ ] Print-friendly predictions summary
- [ ] Offline mode with Service Worker
- [ ] Touch gesture controls for 3D on mobile
- [ ] Advanced filtering on data table
- [ ] Chart zoom/pan capabilities
- [ ] Multiple prediction comparison
- [ ] Historical prediction tracking

## Development Guidelines

### Code Style
- Use ES6+ features (arrow functions, const/let, template literals)
- Async/await for API calls
- Descriptive variable names
- JSDoc comments for functions
- Keep functions small and focused

### Adding New Features
1. Update HTML structure if needed
2. Add styles to `styles.css`
3. Implement logic in appropriate JS file
4. Test across browsers
5. Add animation if applicable
6. Update this documentation

### Testing Checklist
- [ ] Form validation works
- [ ] All API calls handle errors
- [ ] Animations smooth (60fps)
- [ ] Mobile responsive
- [ ] Keyboard accessible
- [ ] Screen reader compatible
- [ ] No console errors

---

**Last Updated**: December 2025  
**Version**: 1.0.0  
**Maintainer**: ML Predictor Team
