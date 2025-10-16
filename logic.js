// step 1 select all element
let colorInput = document.querySelector('input[type="color"]');
let applycolorBtn = document.querySelector(".apply-color-btn");
let resetcolorBtn = document.querySelector(".reset-color-btn");
let resultDiv = document.querySelector(".result");
// step 2  : apply color logic
applycolorBtn.addEventListener("click", () => {
  let selectedColor = colorInput.value;
  resultDiv.style.backgroundColor = selectedColor;
  resultDiv.textContent = `Selected Color: ${selectedColor}`;
});
// step 3 Reset color logic
resetcolorBtn.addEventListener("click", () => {
  resultDiv.style.backgroundColor = "#6cc6e0";
  resultDiv.textContent = "";
});
