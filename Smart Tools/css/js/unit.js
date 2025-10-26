function convert() {
  const type = document.getElementById('type').value;
  const value = parseFloat(document.getElementById('value').value);
  const result = document.getElementById('result');
  let output = "";

  if (isNaN(value)) {
    result.textContent = "Please enter a valid number.";
    return;
  }

  if (type === "length") {
    output = `${value} meters = ${value / 1000} kilometers`;
  } else if (type === "weight") {
    output = `${value} kilograms = ${value * 1000} grams`;
  } else if (type === "temperature") {
    output = `${value}°C = ${(value * 9 / 5) + 32}°F`;
  }

  result.textContent = output;
}
