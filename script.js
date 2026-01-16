let counter = 0;
let spiritualValue = 0;

function increase() {
    counter++;

    if (counter === 33) {
        counter = 0;
        spiritualValue++;
        updateSpiritualValue();
    }

    updateCounter();
}

function decrease() {
    counter--;
    if (counter < 0) counter = 0;
    updateCounter();
}

function resetCounter() {
    counter = 0;
    spiritualValue = 0;
    updateCounter();
    updateSpiritualValue();
}

function updateCounter() {
    document.getElementById("currentvalue").innerText = counter;
}

function updateSpiritualValue() {
    document.getElementById("sprit").innerText = spiritualValue;
}
