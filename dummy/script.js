const colorBox = document.getElementById('colorBox');
const colorText = document.getElementById('colorText');
const buttons = document.querySelectorAll('.color-btn');
const randomBtn = document.getElementById('randomBtn');
const resetBtn = document.getElementById('resetBtn');

// Function to change color
function changeColor(color) {
  colorBox.style.backgroundColor = color;
  colorText.textContent = `Current: ${color}`;
}

// Predefined color buttons
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const color = btn.dataset.color;
    changeColor(color);
  });
});

// Random color generator
randomBtn.addEventListener('click', () => {
  const randomColor = `#${Math.floor(Math.random()*16777215).toString(16).padStart(6, '0')}`;
  changeColor(randomColor);
});

// Reset to default
resetBtn.addEventListener('click', () => {
  changeColor('#f2f2f2');
});
