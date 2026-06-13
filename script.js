const canvas = document.getElementById('paint-canvas');
const ctx = canvas.getContext('2d');

const colorPickers = document.querySelectorAll('.color-picker');
const customColorInput = document.getElementById('custom-color');
const brushSizeSlider = document.getElementById('brush-size');
const sizeVal = document.getElementById('size-val');
const clearBtn = document.getElementById('clear-btn');
const saveBtn = document.getElementById('save-btn');

// Canvas ka size fix karna screen ke hisab se
function resizeCanvas() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    
    // Canvas reset hone par background ko clean white rakhna
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Variables drawing state track karne ke liye
let isDrawing = false;
let currentColor = '#FFB7B2';
let currentSize = 8;

// Initial setup
resizeCanvas();

// Drawing settings
ctx.lineCap = 'round';   // Line ke corners smooth rounds honge
ctx.lineJoin = 'round';

// Drawing shuru karna
function startDrawing(e) {
    isDrawing = true;
    draw(e); // Single dot click karne par bhi thoda point bane
}

// Drawing rokna
function stopDrawing() {
    isDrawing = false;
    ctx.beginPath(); // Nayi line fresh start ho sake
}

// Draw karne ka main logic
function draw(e) {
    if (!isDrawing) return;

    ctx.lineWidth = currentSize;
    ctx.strokeStyle = currentColor;

    // Mouse coordinates check karna canvas ke andar
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
}

// Event Listeners Mouse ke liye
canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('mouseout', stopDrawing);

// Color Selection logic
colorPickers.forEach(picker => {
    picker.addEventListener('click', (e) => {
        // Purane active color se border hatana
        document.querySelector('.color-picker.active').classList.remove('active');
        // Naye par border lagana
        e.target.classList.add('active');
        
        currentColor = e.target.getAttribute('data-color');
        customColorInput.value = currentColor;
    });
});

// Custom Color Picker logic
customColorInput.addEventListener('input', (e) => {
    currentColor = e.target.value;
    // Sidebar circle border ko update rakhna
    document.querySelector('.color-picker.active').classList.remove('active');
});

// Brush Size change logic
brushSizeSlider.addEventListener('input', (e) => {
    currentSize = e.target.value;
    sizeVal.textContent = currentSize;
});

// Clear Canvas logic
clearBtn.addEventListener('click', () => {
    if(confirm("Kya aap sach me canvas clear karna chahte hain?")) {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
});

// Save/Download Canvas Image logic
saveBtn.addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = 'my-aesthetic-art.png';
    link.href = canvas.toDataURL();
    link.click();
});

// Screen resize hone par canvas kharab na ho
window.addEventListener('resize', () => {
    // Note: Resize karne par drawing thodi reset ho sakti hai basic canvas me
    // Par layout sahi rehta hai.
});