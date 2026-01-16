display.value = display.value.slice(0, display.value.length -1);
const disp = document.getElementById("display");
disp.value = disp.value.slice(0, -1);
    let currentInput = "";
    let currentOperation = "";
    let previousInput = "";

    function number(num) {
      currentInput += num;
      document.getElementById("display").value = `${previousInput} ${currentOperation} ${currentInput}`;
    }

    function operation(op) {
      if (currentInput === '') return;
      if (previousInput !== '') {
        calculate();
      }
      currentOperation = op;
      previousInput = currentInput;
      currentInput = '';
      document.getElementById("display").value = `${previousInput} ${currentOperation}`;
    }

    function calculate() {
      if (previousInput === "" || currentInput === "") return;
      let result;
      let prev = Number(previousInput);
      let current = Number(currentInput);
      switch (currentOperation) {
        case '+':
          result = prev + current;
          break;
        case '-':
          result = prev - current;
          break;
        case '*':
          result = prev * current;
          break;
        case '/':
          if (current === 0) {
            alert("Cannot divide by zero");
            return;
          }
          result = prev / current;
          break;
        default:
          return;
      }
      currentInput = result.toString();
      currentOperation = "";
      previousInput = "";
      document.getElementById("display").value = currentInput;
    }

    function del() {
      const disp = document.getElementById("display");
      if (currentInput !== "") {
        currentInput = currentInput.slice(0, -1);
      } else if (currentOperation !== "") {
        currentOperation = "";
      } else if (previousInput !== "") {
        previousInput = previousInput.slice(0, -1);
      }
      disp.value = `${previousInput} ${currentOperation} ${currentInput}`.trim();
    }

    function clearDisplay() {
      currentInput = "";
      previousInput = "";
      currentOperation = "";
      document.getElementById("display").value = "";
    }