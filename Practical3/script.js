// Variables and scope demonstration
var bankName = "Secure Bank Ltd."; // Function-scoped
let branchName = "Main Branch";    // Block-scoped
const bankCode = 101;              // Block-scoped; cannot be reassigned

function showBankDetails() {
    let accountType = "Savings Account";
    console.log(bankName);
    console.log(branchName);
    console.log(bankCode);
    console.log(accountType);

    // Block scope demonstration
    if (true) {
        let branchCode = "B01";
        const city = "Ahmedabad";
        console.log(branchCode);
        console.log(city);
    }
    // branchCode and city cannot be accessed outside this block.
}
showBankDetails();

// Function with parameters and a return value
function calculateSimpleInterest(principal, rate, time) {
    return (principal * rate * time) / 100;
}

// Loan eligibility: relational, logical, if, if-else and nested if
document.getElementById("loanButton").addEventListener("click", function () {
    const age = Number(document.getElementById("age").value);
    const income = Number(document.getElementById("income").value);
    const result = document.getElementById("loanResult");

    if (age <= 0 || income <= 0 || !Number.isFinite(age) || !Number.isFinite(income)) {
        result.textContent = "Please enter a valid age and monthly income.";
    } else if (age >= 21 && age <= 60) {
        if (income >= 25000) {
            result.textContent = "You are eligible for a loan.";
        } else {
            result.textContent = "You are not eligible: minimum income is Rs. 25,000.";
        }
    } else {
        result.textContent = "You are not eligible: age must be between 21 and 60.";
    }
});

// Simple interest and total amount
document.getElementById("interestButton").addEventListener("click", function () {
    const principal = Number(document.getElementById("principal").value);
    const rate = Number(document.getElementById("rate").value);
    const time = Number(document.getElementById("time").value);
    const result = document.getElementById("interestResult");

    if (principal <= 0 || rate < 0 || time <= 0) {
        result.textContent = "Enter a positive principal and time, and a non-negative rate.";
        return;
    }

    const interest = calculateSimpleInterest(principal, rate, time);
    const totalAmount = principal + interest; // Arithmetic and assignment-related calculation
    result.textContent = "Simple Interest = Rs. " + interest.toFixed(2) +
        " | Total Amount = Rs. " + totalAmount.toFixed(2);
});

// EMI calculation
function calculateEMI(principal, annualRate, months) {
    const monthlyRate = annualRate / (12 * 100);

    if (monthlyRate === 0) {
        return principal / months;
    }

    const factor = Math.pow(1 + monthlyRate, months);
    return (principal * monthlyRate * factor) / (factor - 1);
}

document.getElementById("emiButton").addEventListener("click", function () {
    const principal = Number(document.getElementById("loanAmount").value);
    const annualRate = Number(document.getElementById("annualRate").value);
    const months = Number(document.getElementById("months").value);
    const result = document.getElementById("emiResult");

    if (principal <= 0 || annualRate < 0 || months <= 0) {
        result.textContent = "Enter a valid loan amount, rate and period.";
        return;
    }

    const emi = calculateEMI(principal, annualRate, months);
    result.textContent = "Monthly EMI = Rs. " + emi.toFixed(2);
});

// Switch statement for account type
function getAccountType(choice) {
    switch (choice) {
        case "1":
            return "Savings Account";
        case "2":
            return "Current Account";
        case "3":
            return "Fixed Deposit";
        default:
            return "Unknown Account";
    }
}

// Account summary: for, while and do-while loops
document.getElementById("summaryButton").addEventListener("click", function () {
    const openingBalance = Number(document.getElementById("balance").value);
    const annualRate = Number(document.getElementById("accountRate").value);
    const result = document.getElementById("summaryResult");

    if (openingBalance < 0 || annualRate < 0 ||
        !Number.isFinite(openingBalance) || !Number.isFinite(annualRate)) {
        result.textContent = "Enter valid balance and interest rate.";
        return;
    }

    let output = "Monthly interest table (simple interest):<br>";
    let totalInterest = 0;

    // for loop: display interest for months 1 to 3
    for (let month = 1; month <= 3; month++) {
        const interest = (openingBalance * annualRate * month) / 1200;
        output += "Month " + month + ": Rs. " + interest.toFixed(2) + "<br>";
    }

    // while loop: calculate total interest for 3 months
    let monthCount = 1;
    while (monthCount <= 3) {
        totalInterest += (openingBalance * annualRate) / 1200;
        monthCount++;
    }

    // do-while loop: show account type at least once
    let accountChoice = "1";
    let accountText = "";
    do {
        accountText = getAccountType(accountChoice);
        accountChoice = "0";
    } while (accountChoice === "1");

    // Conditional operator
    const status = openingBalance >= 5000 ? "Standard" : "Basic";

    output += "Total interest for 3 months = Rs. " + totalInterest.toFixed(2) + "<br>";
    output += "Account Type: " + accountText + "<br>";
    output += "Account Category: " + status;
    result.innerHTML = output;

    // Assignment operator demonstration
    let updatedBalance = openingBalance;
    updatedBalance += totalInterest;
    console.log("Balance after 3 months' interest: Rs. " + updatedBalance.toFixed(2));
});
