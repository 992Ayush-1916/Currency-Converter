let baseCurrency = "aed"; // default base
let targetCurrency = null;
let exchangeRates = null;

const choices = document.querySelectorAll(".choices select");
const amountInput = document.querySelector("input");
const btn = document.querySelector("button");
const result = document.querySelector(".final-message p");

// Populate dropdowns
choices.forEach((select, index) => {
  for (let code in countryList) {
    const option = document.createElement("option");
    option.value = code.toLowerCase();
    option.innerText = code.toUpperCase();
    select.append(option);
  }

  select.addEventListener("change", async (e) => {
    updateFlag(e.target);

    if (index === 0) {
      // Base currency selected
      baseCurrency = e.target.value.toLowerCase();
      await fetchRates(baseCurrency);
    } else {
      // Target currency selected
      targetCurrency = e.target.value.toLowerCase();
    }
  });
});

// Fetch exchange rates for base currency
const fetchRates = async (base) => {
  try {
    const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${base}.json`;
    const response = await fetch(url);
    const data = await response.json();
    exchangeRates = data[base]; // store all rates for base
  } catch (error) {
    console.error("Error fetching rates:", error);
    result.textContent = "Error fetching exchange rates. Try again later.";
  }
};

// Update flag image
const updateFlag = (element) => {
  const currCode = element.value.toUpperCase();
  const countryCode = countryList[currCode];
  const newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  const image = element.parentElement.querySelector("img");
  image.src = newSrc;
};

// Handle conversion
btn.addEventListener("click", (evt) => {
  evt.preventDefault();

  const amtVal = parseFloat(amountInput.value);

  if (!baseCurrency || !targetCurrency) {
    result.textContent = "⚠️ Please select both currencies first.";
    return;
  }
  if (!exchangeRates || !exchangeRates[targetCurrency]) {
    result.textContent = "⚠️ Exchange rate not available.";
    return;
  }
  if (isNaN(amtVal) || amtVal <= 0) {
    result.textContent = "⚠️ Please enter a valid amount.";
    return;
  }

  const converted = (amtVal * exchangeRates[targetCurrency]).toFixed(3);
  result.textContent = `Converted Amount: ${converted} ${targetCurrency.toUpperCase()}`;
});
