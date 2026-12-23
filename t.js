
// Select billing toggle
const billingToggle =
    document.getElementById("billingToggle");

// Select all price elements
const prices =
    document.querySelectorAll(".price");

// Select billing period elements
const periods =
    document.querySelectorAll(".billing-period");

// Listen for toggle changes
billingToggle.addEventListener("change", function () {

    prices.forEach((price, index) => {

        if (billingToggle.checked) {

            // Yearly pricing
            price.textContent =
                price.dataset.yearly;

            periods[index].textContent = "/month (billed yearly)";

        } else {

            // Monthly pricing
            price.textContent =
                price.dataset.monthly;

            periods[index].textContent = "/month";

        }

    });

});

// Subscription button events
const buttons =
    document.querySelectorAll(".pricing-card button");

buttons.forEach((button, index) => {

    button.addEventListener("click", () => {

        const plans = ["Basic", "Pro", "Premium"];

        alert("You selected the " + plans[index] + " plan!");

    });

});
