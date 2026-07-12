let num1 = "";
let num2 = "";
let operator = null;

function add(num1, num2) {
  return Number(num1) + Number(num2);
}
function subtract(num1, num2) {
  return Number(num1) - Number(num2);
}
function multiply(num1, num2) {
  return Number(num1) * Number(num2);
}
function divide(num1, num2) {
  if (Number(num2) === 0) {
    return "ERROR";
  }

  return Number((Number(num1) / Number(num2)).toFixed(4));
}
function operate(operator, num1, num2) {
  num1 = Number(num1);
  num2 = Number(num2);

  switch (operator) {
    case "+":
      return add(num1, num2);

    case "-":
      return subtract(num1, num2);

    case "x":
      return multiply(num1, num2);

    case "/":
      return divide(num1, num2);
  }
}

const display = document.getElementById("display");

const numbers = document.querySelectorAll(".num");
numbers.forEach((num) => {
  num.addEventListener("click", () => {
    if (operator === null) {
      if (num1.length < 14) {
        num1 += num.textContent;
        display.textContent = num1;
      }
    } else {
      if (num2.length < 14) {
        num2 += num.textContent;
        display.textContent = num2;
      }
    }
  });
});

const clear = document.getElementById("clear");
clear.addEventListener("click", () => {
  num1 = "";
  num2 = "";
  operator = null;
  display.textContent = "0";
});

const deleteButton = document.getElementById("del");
deleteButton.addEventListener("click", () => {
  if (operator === null) {
    num1 = num1.slice(0, -1);
    display.textContent = num1 || "0";
  } else {
    num2 = num2.slice(0, -1);
    display.textContent = num2 || "0";
  }
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Backspace") {
      if (operator === null) {
        num1 = num1.slice(0, -1);
        display.textContent = num1 || "0";
      } else {
        num2 = num2.slice(0, -1);
        display.textContent = num2 || "0";
      }
    }
  });

const signFlip = document.getElementById("sign-flip");
signFlip.addEventListener("click", () => {
  if (operator === null) {
    if (num1 !== "" && Number(num1) !== 0 && num1 !== ".") {
      if (num1.charAt(0) === "-") {
        num1 = num1.slice(1);
        display.textContent = num1;
      } else {
        num1 = "-" + num1;
      }
      display.textContent = num1;
    }
  } else {
    if (num2 !== "" && Number(num2) !== 0 && num2 !== ".") {
      if (num2.charAt(0) === "-") {
        num2 = num2.slice(1);
      } else {
        num2 = "-" + num2;
      }
      display.textContent = num2;
    }
  }
});

const decimal = document.getElementById("decimal");
decimal.addEventListener("click", () => {
  if (operator === null) {
    if (!num1.includes(".")) {
      num1 = num1 + ".";
    }
    if (num1 === ".") {
      num1 = "0" + num1;
    }
    display.textContent = num1;
  } else {
    if (!num2.includes(".")) {
      num2 = num2 + ".";
    }
    if (num2 === ".") {
      num2 = "0" + num2;
    }
    display.textContent = num2;
  }
});

const operations = document.querySelectorAll(".op");
operations.forEach((opButton) => {
  opButton.addEventListener("click", () => {
    if (num1 !== "" && num2 !== "" && operator !== null) {
      let result = operate(operator, num1, num2);

      num1 = Number(result);
      num2 = "";
      operator = opButton.id;
      display.textContent = result;
    } else {
      if (num1 !== "") {
        operator = opButton.id;
      }
    }
  });
});
