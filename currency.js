const base = "https://v6.exchangerate-api.com/v6/d040b6c35cb99068268d4c35/latest/";
const drop = document.querySelectorAll(".drop select");
const btn = document.querySelector("form button");
const fromcu = document.querySelector(".from select");
const tocu = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// Populate dropdown
for (let select of drop) {
    for (let code in countryList) {
        let newopt = document.createElement("option");
        newopt.innerText = code;
        newopt.value = code;

        if (select.name === "from-country" && code === "USD") {
            newopt.selected = "selected";
        } 
        else if (select.name === "to-country" && code === "INR") {
            newopt.selected = "selected";
        }

        select.append(newopt);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

// Update flag
const updateFlag = (element) => {
    let code = element.value;
    let countrycode = countryList[code];
    let newSrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

// 🔹 Function to get exchange rate
const updateExchangeRate = async () => {
    let amt = document.querySelector("form input");
    let amtval = amt.value;

    if (amtval === "" || amtval < 1) {
        amtval = 1;
        amt.value = "1";
    }

    const URL = `${base}${fromcu.value}`;

    let response = await fetch(URL);
    let data = await response.json();

    let rate = data.conversion_rates[tocu.value];
    let finalAmount = amtval * rate;

    msg.innerText = `${amtval} ${fromcu.value} = ${finalAmount.toFixed(2)} ${tocu.value}`;
};

// Button click
btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    updateExchangeRate();
});

// 🔹 Run automatically when page loads
window.addEventListener("load", () => {
    updateExchangeRate();
});