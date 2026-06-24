document.getElementById("mortgageForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let amount = parseFloat(document.getElementById("amount").value);
    let term = parseFloat(document.getElementById("term").value);
    let rate = parseFloat(document.getElementById("rate").value);

    if(isNaN(amount) || isNaN(term) || isNaN(rate)){
        alert("Please fill in all fields");
        return;
    }

    let r = rate / 100 / 12;
    let n = term * 12;

    let monthly =
        amount *
        (r * Math.pow(1 + r, n))
        /
        (Math.pow(1 + r, n) - 1);

    let total = monthly * n;

    document.getElementById("results").innerHTML = `
        <div class="result-card">
            <p>Your monthly repayments</p>

            <h1>£${monthly.toFixed(2)}</h1>

            <hr>

            <p>Total you'll repay over the term</p>

            <h3>£${total.toFixed(2)}</h3>
        </div>
    `;
});

document.getElementById("clearBtn")
.addEventListener("click", function(e){

    e.preventDefault();

    document.getElementById("mortgageForm").reset();

    document.getElementById("results").innerHTML = `
        <div class="empty-result">
            <h2>Results shown here</h2>
            <p>
                Complete the form and click
                "Calculate Repayments"
                to see your monthly repayments.
            </p>
        </div>
    `;
});