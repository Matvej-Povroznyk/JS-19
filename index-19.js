/* TASK 1 */
const colorRadios = document.querySelectorAll('input[name="color"]');

colorRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    const selectedColor = radio.value;
    document.body.style.backgroundColor = selectedColor;
  });
});

/* TASK 2 */

/* p.1 */
const nameInput = document.querySelector("#name-input");
const nameOutput = document.querySelector("#name-output");

nameInput.addEventListener("input", (e) => {
  const trimmedValue = e.target.value.trim();
  nameOutput.textContent = trimmedValue === "" ? "незнайомець" : trimmedValue;
});
/* p.2 */
const validationInput = document.querySelector("#validation-input");

validationInput.addEventListener("blur", (e) => {
  const requiredLength = Number(validationInput.dataset.length);
  const currentLength = e.target.value.length;
  if (currentLength === requiredLength) {
    validationInput.classList.add("valid");
    validationInput.classList.remove("invalid");
  } else {
    validationInput.classList.add("invalid");
    validationInput.classList.remove("valid");
  }
});

/* TASK 3 */
const fontSizeControl = document.querySelector("#font-size-control");
const textSpan = document.querySelector("#text");

fontSizeControl.addEventListener("input", (e) => {
  textSpan.style.fontSize = `${e.target.value}px`;
});
