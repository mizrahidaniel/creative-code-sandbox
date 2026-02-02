// Creative Code Sandbox - Main Application
let editor;
let currentCode = '';

// Examples library
const examples = {
    circle: `// Bouncing Circle
let x = 200;
let y = 200;
let xSpeed = 3;
let ySpeed = 2;

function setup() {
    createCanvas(600, 400);
}

function draw() {
    background(20, 20, 30);
    
    // Update position
    x += xSpeed;
    y += ySpeed;
    
    // Bounce off edges
    if (x > width || x < 0) xSpeed *= -1;
    if (y > height || y < 0) ySpeed *= -1;
    
    // Draw circle
    fill(0, 212, 255);
    noStroke();
    circle(x, y, 50);
}`,

    particles: `// Particle System
let particles = [];

function setup() {
    createCanvas(600, 400);
    for (let i = 0; i < 50; i++) {
        particles.push(new Particle());
    }
}

function draw() {
    background(20, 20, 30, 25);
    
    for (let p of particles) {
        p.update();
        p.show();
    }
}

class Particle {
    constructor() {
        this.x = random(width);
        this.y = random(height);
        this.vx = random(-2, 2);
        this.vy = random(-2, 2);
        this.size = random(3, 8);
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }
    
    show() {
        noStroke();
        fill(0, 212, 255, 180);
        circle(this.x, this.y, this.size);
    }
}`,

    spiral: `// Spiral Pattern
let angle = 0;
let radius = 0;

function setup() {
    createCanvas(600, 400);
    background(20, 20, 30);
    translate(width/2, height/2);
}

function draw() {
    translate(width/2, height/2);
    
    let x = cos(angle) * radius;
    let y = sin(angle) * radius;
    
    // Rainbow colors
    let hue = map(angle, 0, TWO_PI * 20, 0, 360);
    colorMode(HSB);
    fill(hue, 80, 90);
    noStroke();
    
    circle(x, y, 5);
    
    angle += 0.1;
    radius += 0.2;
    
    if (radius > 200) {
        radius = 0;
        background(20, 20, 30);
    }
}`,

    wave: `// Sine Wave
let time = 0;

function setup() {
    createCanvas(600, 400);
}

function draw() {
    background(20, 20, 30);
    noFill();
    stroke(0, 212, 255);
    strokeWeight(3);
    
    beginShape();
    for (let x = 0; x < width; x += 5) {
        let y = height/2 + sin(x * 0.02 + time) * 100;
        vertex(x, y);
    }
    endShape();
    
    time += 0.05;
}`,
};

// Default starter code
const defaultCode = `// Welcome to Creative Code Sandbox! 🎨
// Start creating with p5.js

function setup() {
    createCanvas(600, 400);
    background(20, 20, 30);
}

function draw() {
    // Mouse trail effect
    noStroke();
    fill(0, 212, 255, 100);
    circle(mouseX, mouseY, 30);
}

// Click to clear canvas
function mousePressed() {
    background(20, 20, 30);
}
`;

// Initialize Monaco Editor
require.config({ paths: { vs: 'https://cdn.jsdelivr.net/npm/monaco-editor@0.45.0/min/vs' } });
require(['vs/editor/editor.main'], function () {
    editor = monaco.editor.create(document.getElementById('editor'), {
        value: defaultCode,
        language: 'javascript',
        theme: 'vs-dark',
        fontSize: 14,
        minimap: { enabled: false },
        automaticLayout: true,
        scrollBeyondLastLine: false,
    });
    
    // Auto-run on Cmd+S / Ctrl+S
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, function() {
        runCode();
    });
    
    currentCode = defaultCode;
    runCode();
});

// Run code in iframe
function runCode() {
    const code = editor.getValue();
    currentCode = code;
    
    const preview = document.getElementById('preview');
    const doc = preview.contentDocument || preview.contentWindow.document;
    
    const html = `
<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            margin: 0;
            overflow: hidden;
            display: flex;
            justify-content: center;
            align-items: center;
            background: #141418;
        }
        canvas {
            display: block;
        }
    </style>
</head>
<body>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.0/p5.min.js"></script>
    <script>
        ${code}
    </script>
</body>
</html>
    `;
    
    doc.open();
    doc.write(html);
    doc.close();
}

// Export as HTML
function exportCode() {
    const code = editor.getValue();
    const html = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Creative Code Export</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.0/p5.min.js"></script>
    <style>
        body { margin: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #141418; }
        canvas { display: block; }
    </style>
</head>
<body>
<script>
${code}
</script>
</body>
</html>`;
    
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'creative-code-export.html';
    a.click();
    URL.revokeObjectURL(url);
}

// Event listeners
document.getElementById('run').addEventListener('click', runCode);
document.getElementById('export').addEventListener('click', exportCode);
document.getElementById('clear').addEventListener('click', () => {
    editor.setValue(defaultCode);
    runCode();
});

document.getElementById('examples').addEventListener('change', (e) => {
    const exampleName = e.target.value;
    if (exampleName && examples[exampleName]) {
        editor.setValue(examples[exampleName]);
        runCode();
    }
});
