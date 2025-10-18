function convertTemperature() {
  const temp = parseFloat(document.getElementById("temperature").value);
  const fromUnit = document.getElementById("fromUnit").value;
  const toUnit = document.getElementById("toUnit").value;
  const popup = document.getElementById("popup");
  const popupResult = document.getElementById("popup-result");

  if (isNaN(temp)) {
    popupResult.textContent = "❗ Please enter a valid number!";
    popup.style.display = "flex";
    return;
  }

  let celsius;

  // Convert from input unit to Celsius
  if (fromUnit === "celsius") celsius = temp;
  else if (fromUnit === "fahrenheit") celsius = ((temp - 32) * 5) / 9;
  else if (fromUnit === "kelvin") celsius = temp - 273.15;

  // Convert Celsius to target unit
  let convertedTemp;
  if (toUnit === "celsius") convertedTemp = celsius;
  else if (toUnit === "fahrenheit") convertedTemp = (celsius * 9) / 5 + 32;
  else if (toUnit === "kelvin") convertedTemp = celsius + 273.15;

  // Show popup with animated result
  popupResult.innerHTML = `🔥 <b>${convertedTemp.toFixed(2)} °${toUnit.charAt(0).toUpperCase()}</b>`;
  popup.style.display = "flex";
}

// Close the popup
function closePopup() {
  const popup = document.getElementById("popup");
  popup.style.display = "none";
}
