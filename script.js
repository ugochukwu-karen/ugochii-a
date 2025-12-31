//Theme / mood switch
const themeBtn = document.getElementById("themeBtn");
let pinkMode = true;

themeBtn.addEventListener("click", () => {
document.body.style.backgroundColor = pinkMode ? "#fff" : "#ffe6f0";
pinkMode = !pinkMode;
});

// Skill level display
const skillBtn = document.getElementById("skillBtn");
const skillText = document.getElementById("skillText");

skillBtn.addEventListener("click", () => {
skillText.textContent =
"I am confident in HTML, CSS, and Product Design, with growing experience in JavaScript and Python.";
});

// Image preview (real functionality)
const imageInput = document.getElementById("imageInput");
const imagePreview = document.getElementById("imagePreview");

imageInput.addEventListener("change", () => {
imagePreview.innerHTML = "";

Array.from(imageInput.files).forEach(file => {
const reader = new FileReader();
reader.onload = () => {
const img = document.createElement("img");
img.src = reader.result;
imagePreview.appendChild(img);
};
reader.readAsDataURL(file);
});
});