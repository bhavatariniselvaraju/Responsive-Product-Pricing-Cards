const monthlyBtn = document.getElementById("monthly");
const yearlyBtn = document.getElementById("yearly");

const prices = document.querySelectorAll(".amount");
const periods = document.querySelectorAll(".period");

function setPeriod(period) {

    prices.forEach((price, index) => {

        if (period === "monthly") {
            price.textContent = price.dataset.monthly;
            periods[index].textContent = "/ month";
        } else {
            price.textContent = price.dataset.yearly;
            periods[index].textContent = "/ year";
        }

    });

    monthlyBtn.classList.toggle("active", period === "monthly");
    yearlyBtn.classList.toggle("active", period === "yearly");

    monthlyBtn.setAttribute("aria-pressed", period === "monthly");
    yearlyBtn.setAttribute("aria-pressed", period === "yearly");
}

monthlyBtn.addEventListener("click", () => {
    setPeriod("monthly");
});

yearlyBtn.addEventListener("click", () => {
    setPeriod("yearly");
});

setPeriod("monthly");


document.querySelectorAll(".choose-btn").forEach(button => {

    button.addEventListener("click", () => {

        const plan = button.closest(".card").querySelector("h3").textContent;

        alert("Thank you for choosing the " + plan + " plan!");

    });

});
