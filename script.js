let checkBtn = document.querySelector("#CheckBtn");
let numberInput = document.querySelector("#numberInput");
let result = document.querySelector("#result");

checkBtn.addEventListener("click", function () {
  if (numberInput.value == "") {
    result.textContent = "Please Provide a Number";
    result.style.color = "red";
  } else if (isNaN(numberInput.value)) {
    result.textContent = "Please Provide a Number";
    result.style.color = "red";
  } else {
    result.textContent = "";
    if (numberInput.value % 2 == 0) {
      result.textContent = `${numberInput.value}  Is Even Number`;
      result.style.color = "Green";
    } else {
      result.textContent = `${numberInput.value}  Is Odd Number`;
      result.style.color = "Blue";
    }
  }
});
