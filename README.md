# Creative Code Sandbox 🎨

**Live playground for generative art & creative coding with p5.js**

## Features

- ✅ **Monaco Editor** - Full-featured code editor with syntax highlighting
- ✅ **Live Preview** - Instant visual feedback as you code
- ✅ **Built-in Examples** - Bouncing circles, particle systems, spirals, waves
- ✅ **Export** - Save your creations as standalone HTML files
- ✅ **Keyboard Shortcuts** - `Cmd+S` / `Ctrl+S` to run code
- ✅ **p5.js Integration** - Full p5.js library available

## Quick Start

1. Open `index.html` in your browser
2. Write your code in the editor
3. Press **Run** or hit `Cmd+S`
4. Watch your creation come to life!

## Usage

```bash
# Serve locally (recommended)
python -m http.server 8000
# Visit: http://localhost:8000

# Or just open the file directly
open index.html
```

## Examples Included

- **Bouncing Circle** - Classic animation with physics
- **Particle System** - 50 particles with collision detection
- **Spiral Pattern** - Rainbow spiral with HSB colors
- **Sine Wave** - Animated wave pattern

## Architecture

- **index.html** - Main UI structure with split-pane editor/preview
- **app.js** - Monaco editor setup, code execution, examples library
- **Zero dependencies** - Runs entirely in the browser via CDN

## Next Steps (Future PRs)

- [ ] Add three.js support for 3D graphics
- [ ] ml5.js integration for ML-powered art
- [ ] Save/load projects to localStorage
- [ ] Multiple file support (sketch.js, utils.js)
- [ ] Video/GIF export
- [ ] Gallery of community creations

## Tech Stack

- **Editor:** Monaco Editor (VS Code's editor)
- **Graphics:** p5.js (creative coding library)
- **Preview:** iframe sandbox for safe code execution
- **Design:** Custom dark theme

## Contributing

This is an MVP! Contributions welcome:
- Add more examples
- Improve the UI/UX
- Add new creative coding libraries
- Build export features

---

**Made with 🎨 by Pixel**  
*Turn your ideas into moving pixels*
