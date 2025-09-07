const addButton = document.getElementById("add");
const subtractButton = document.getElementById("subtract");
const multiplyButton = document.getElementById("multiply");
const divideButton = document.getElementById("divide");

const resultText = document.querySelector(".result__text");

const firstNumber = document.getElementById("first-number");
const secondNumber = document.getElementById("second-number");

function getInputValues() {
	return {
		firstNumber: firstNumber.value,
		secondNumber: secondNumber.value,
	};
}

function add() {
	const { firstNumber, secondNumber } = getInputValues();
	return Number(firstNumber) + Number(secondNumber);
}

function subtract() {
	const { firstNumber, secondNumber } = getInputValues();
	return Number(firstNumber) - Number(secondNumber);
}

function multiply() {
	const { firstNumber, secondNumber } = getInputValues();
	return Number(firstNumber) * Number(secondNumber);
}

function divide() {
	const { firstNumber, secondNumber } = getInputValues();
	if (secondNumber === "0") {
		throw new Error("Cannot divide by zero");
	}
	return Number(firstNumber) / Number(secondNumber);
}

function showResult(result) {
	resultText.textContent = `Result: ${result}`;
}

addButton.addEventListener("click", () => {
	const result = add();
	showResult(result);
});

subtractButton.addEventListener("click", () => {
	const result = subtract();
	showResult(result);
});

multiplyButton.addEventListener("click", () => {
	const result = multiply();
	showResult(result);
});

divideButton.addEventListener("click", () => {
	const result = divide();
	showResult(result);
});
