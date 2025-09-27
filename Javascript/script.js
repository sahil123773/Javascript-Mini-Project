let display = document.getElementById("display");
let buttons = document.querySelectorAll(".buttons button");
function calculate(calc) {
   
    const numbers = calc.split(/[\+\-\*\/%]/).map(Number);
    const operators = calc.replace(/[0-9\.]/g, '').split('');

    if (numbers.length === 0) return 0;

    let result = numbers[0];

    for (let i = 0; i < operators.length; i++) {
        switch (operators[i]) {
            case '+':
                result += numbers[i + 1];
                break;
            case '-':
                result -= numbers[i + 1];
                break;
            case '*':
                result *= numbers[i + 1];
                break;
            case '/':
                result /= numbers[i + 1];
                break;
            case '%':
                result %= numbers[i + 1];
                break;
        }
    }

    return result;
}
buttons.forEach(button => {
    button.addEventListener("click", () => {
        let value = button.dataset.value || button.textContent;
        switch (value) {
            case "AC":
                display.value = "";
                break;

            case "%":
                display.value += "%";
                break;

            case "delete":
                display.value = display.value.slice(0, -1);
                break;

            case "/":
                display.value += "/";
                break;

            case "7":
                display.value += "7";
                break;

            case "8":
                display.value += "8";
                break;

            case "9":
                display.value += "9";
                break;

            case "*":
                display.value += "*";
                break;

            case "4":
                display.value += "4";
                break;

            case "5":
                display.value += "5";
                break;

            case "6":
                display.value += "6";
                break;

            case "-":
                display.value += "-";
                break;

            case "1":
                display.value += "1";
                break;

            case "2":
                display.value += "2";
                break;

            case "3":
                display.value += "3";
                break;

            case "+":
                display.value += "+";
                break;

            case "00":
                display.value += "00";
                break;

            case "0":
                display.value += "0";
                break;

            case ".":
                display.value += ".";
                break;

            case "=":
            try {
                display.value = calculate(display.value);
            } catch {
                    display.value = "Error";
            }
            break;

         default:
            display.value += value;
        }
    

    })
});
