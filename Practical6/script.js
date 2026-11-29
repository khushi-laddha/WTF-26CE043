// Display a promotional offer after 2 seconds
setTimeout(function () {
    document.getElementById("offerMessage").textContent =
        "Special Offer! Get 20% off on selected travel packages.";
}, 2000);


// Update promotional messages at regular intervals
const offers = [
    "Explore new destinations with WanderGo!",
    "Book your next holiday today!",
    "Special prices on selected travel packages!"
];

let offerIndex = 0;

setInterval(function () {
    document.getElementById("offerMessage").textContent =
        offers[offerIndex];

    offerIndex = (offerIndex + 1) % offers.length;
}, 6000);


// Callback function
function showCompletionMessage(callback) {
    setTimeout(function () {
        callback("Packages loaded successfully.");
    }, 500);
}

function displayCompletion(message) {
    document.getElementById("loadingMessage").textContent = message;
}


// Store package information
let allPackages = [];


// Display packages dynamically
function displayPackages(packages) {
    const packageList = document.getElementById("packageList");
    const packageCount = document.getElementById("packageCount");

    packageList.innerHTML = "";

    packageCount.textContent =
        "Showing " + packages.length + " package(s).";

    if (packages.length === 0) {
        packageList.textContent = "No matching packages found.";
        return;
    }

    packages.forEach(function (item) {
        const card = document.createElement("div");
        card.className = "package";

        const title = document.createElement("h3");
        title.textContent = item.destination;

        const duration = document.createElement("p");
        duration.textContent = "Duration: " + item.duration;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = "₹" + item.price;

        const chooseButton = document.createElement("button");
        chooseButton.textContent = "Select This Trip";
        chooseButton.className = "choose-button";
        chooseButton.setAttribute("data-destination", item.destination);

        card.appendChild(title);
        card.appendChild(duration);
        card.appendChild(price);
        card.appendChild(chooseButton);

        packageList.appendChild(card);
    });
}


// Fetch package information from local JSON file
async function loadPackages() {
    const loadingMessage = document.getElementById("loadingMessage");
    const packageList = document.getElementById("packageList");

    loadingMessage.textContent = "Loading packages...";
    packageList.innerHTML = "";

    try {
        const response = await fetch("packages.json");

        if (!response.ok) {
            throw new Error("Unable to retrieve travel packages.");
        }

        allPackages = await response.json();

        displayPackages(allPackages);

        showCompletionMessage(displayCompletion);

    } catch (error) {
        loadingMessage.textContent =
            "Error loading packages. Please try again.";

        document.getElementById("packageCount").textContent =
            "Packages could not be loaded.";

        console.error(error);
    }
}


// Load packages button
document.getElementById("loadPackagesButton")
    .addEventListener("click", loadPackages);


// Search packages by destination
document.getElementById("searchInput")
    .addEventListener("input", function () {
        filterPackages();
    });


// Sort packages by price
document.getElementById("sortPackages")
    .addEventListener("change", function () {
        filterPackages();
    });


// Filter and sort packages
function filterPackages() {
    const searchText =
        document.getElementById("searchInput").value.toLowerCase();

    const sortValue =
        document.getElementById("sortPackages").value;

    let filteredPackages = allPackages.filter(function (item) {
        return item.destination.toLowerCase().includes(searchText);
    });

    if (sortValue === "low") {
        filteredPackages.sort(function (a, b) {
            return a.price - b.price;
        });
    } else if (sortValue === "high") {
        filteredPackages.sort(function (a, b) {
            return b.price - a.price;
        });
    }

    displayPackages(filteredPackages);
}


// Destination selection elements
const destinationSelect = document.getElementById("destination");
const destinationMessage = document.getElementById("destinationMessage");


// Restore saved destination from Local Storage
const savedDestination = localStorage.getItem("preferredDestination");

if (savedDestination) {
    destinationSelect.value = savedDestination;

    destinationMessage.textContent =
        "Previously saved destination: " + savedDestination;
}


// Save destination using Local Storage
document.getElementById("saveDestinationButton")
    .addEventListener("click", function () {

        const destination = destinationSelect.value;

        if (destination === "") {
            destinationMessage.textContent =
                "Please select a destination first.";
            return;
        }

        localStorage.setItem("preferredDestination", destination);

        destinationMessage.textContent =
            "Your destination " + destination + " has been saved.";
    });


// Clear saved destination
document.getElementById("clearDestinationButton")
    .addEventListener("click", function () {

        localStorage.removeItem("preferredDestination");

        destinationSelect.value = "";

        destinationMessage.textContent =
            "Saved destination has been cleared.";
    });


// Select a trip directly from a package card
document.getElementById("packageList")
    .addEventListener("click", function (event) {

        if (event.target.classList.contains("choose-button")) {

            const destination =
                event.target.getAttribute("data-destination");

            destinationSelect.value = destination;

            localStorage.setItem("preferredDestination", destination);

            destinationMessage.textContent =
                "You selected " + destination + ". Your preference has been saved.";

            document.getElementById("destination-section")
                .scrollIntoView({ behavior: "smooth" });
        }
    });


// Theme preference using Local Storage
function applySavedTheme() {
    const savedTheme = localStorage.getItem("preferredTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
    }
}

document.getElementById("themeButton")
    .addEventListener("click", function () {

        document.body.classList.toggle("dark-theme");

        const theme =
            document.body.classList.contains("dark-theme")
                ? "dark"
                : "light";

        localStorage.setItem("preferredTheme", theme);
    });

applySavedTheme();


// Session Storage: maintain visitor count for the current tab
let visitorCount = sessionStorage.getItem("visitorCount");

if (visitorCount === null) {
    visitorCount = 1;
} else {
    visitorCount = Number(visitorCount) + 1;
}

sessionStorage.setItem("visitorCount", visitorCount);

document.getElementById("sessionMessage").textContent =
    "Welcome to WanderGo! You have visited this page " +
    visitorCount + " time(s) in this tab session.";