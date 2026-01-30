const rates = {
  EUR: { EUR: 1, USD: 1.1, GBP: 0.85, JPY: 160 },
  USD: { USD: 1, EUR: 0.91, GBP: 0.77, JPY: 145 },
  GBP: { GBP: 1, EUR: 1.18, USD: 1.3, JPY: 190 },
  JPY: { JPY: 1, EUR: 0.0063, USD: 0.0069, GBP: 0.0053 }
};

const amountFrom = document.getElementById("amountFrom");
const amountTo = document.getElementById("amountTo");
const currencyFrom = document.getElementById("currencyFrom");
const currencyTo = document.getElementById("currencyTo");
const swapBtn = document.getElementById("swap");

Object.keys(rates).forEach(c => {
  currencyFrom.innerHTML += `<option value="${c}">${c}</option>`;
  currencyTo.innerHTML += `<option value="${c}">${c}</option>`;
});

currencyFrom.value = "EUR";
currencyTo.value = "USD";

function convert(fromInput = true) {
  const from = currencyFrom.value;
  const to = currencyTo.value;

  if (fromInput) {
    amountTo.value = amountFrom.value
      ? (amountFrom.value * rates[from][to]).toFixed(2)
      : "";
  } else {
    amountFrom.value = amountTo.value
      ? (amountTo.value / rates[from][to]).toFixed(2)
      : "";
  }
}

amountFrom.addEventListener("input", () => convert(true));
amountTo.addEventListener("input", () => convert(false));
currencyFrom.addEventListener("change", () => convert(true));
currencyTo.addEventListener("change", () => convert(true));

swapBtn.addEventListener("click", () => {
  [currencyFrom.value, currencyTo.value] =
    [currencyTo.value, currencyFrom.value];
  [amountFrom.value, amountTo.value] =
    [amountTo.value, amountFrom.value];
});
