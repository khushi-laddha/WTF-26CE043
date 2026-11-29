// DOM selection methods
const heading = document.getElementById("pageHeading");
const information = document.getElementsByClassName("info");
const paragraphs = document.getElementsByTagName("p");
const firstInfo = document.querySelector(".info");
const allInfo = document.querySelectorAll(".info");

// Modify content
document.getElementById("changeContentButton").addEventListener("click", function () {
    heading.textContent = "Welcome to ShopEase!";
    firstInfo.textContent = "Your shopping experience starts here.";
    document.getElementById("feedback").textContent = "Page content updated.";
});

// Modify CSS styles and an attribute
document.getElementById("changeStyleButton").addEventListener("click", function () {
    heading.style.color = "orange";
    heading.style.textDecoration = "underline";
    heading.setAttribute("title", "ShopEase main heading");
    document.getElementById("feedback").textContent = "Heading style and title attribute changed.";
});

// Create and append an element
document.getElementById("addButton").addEventListener("click", function () {
    const newItem = document.createElement("li");
    newItem.textContent = "New Product";
    document.getElementById("productList").appendChild(newItem);
    document.getElementById("feedback").textContent = "New product added.";
});

// Replace an element
document.getElementById("replaceButton").addEventListener("click", function () {
    const list = document.getElementById("productList");
    if (list.firstElementChild) {
        const newItem = document.createElement("li");
        newItem.textContent = "Updated Product";
        list.replaceChild(newItem, list.firstElementChild);
        document.getElementById("feedback").textContent = "First product replaced.";
    } else {
        document.getElementById("feedback").textContent = "There is no product to replace.";
    }
});

// Remove an element
document.getElementById("removeButton").addEventListener("click", function () {
    const list = document.getElementById("productList");
    if (list.firstElementChild) {
        list.removeChild(list.firstElementChild);
        document.getElementById("feedback").textContent = "First product removed.";
    } else {
        document.getElementById("feedback").textContent = "There is no product to remove.";
    }
});

// Click and double-click events
document.getElementById("homeButton").addEventListener("click", function () {
    document.getElementById("feedback").textContent = "Home button clicked.";
});

document.getElementById("productsButton").addEventListener("click", function () {
    document.getElementById("productSection").scrollIntoView({ behavior: "smooth" });
});

heading.addEventListener("dblclick", function () {
    heading.textContent = "Thank you for visiting ShopEase!";
    document.getElementById("feedback").textContent = "Heading double-clicked.";
});

// Mouseover and mouseout events
heading.addEventListener("mouseover", function () {
    heading.style.backgroundColor = "#d8eef5";
});

heading.addEventListener("mouseout", function () {
    heading.style.backgroundColor = "transparent";
});

// Keydown and keyup events
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keydown", function (event) {
    document.getElementById("searchMessage").textContent =
        "Key pressed: " + event.key;
});

searchInput.addEventListener("keyup", function () {
    document.getElementById("searchMessage").textContent =
        "You typed: " + searchInput.value;
});

// Change event
document.getElementById("category").addEventListener("change", function () {
    document.getElementById("categoryMessage").textContent =
        "Selected category: " + this.value;
});

// Theme switching feature
document.getElementById("themeButton").addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");
    document.getElementById("feedback").textContent =
        document.body.classList.contains("dark-theme") ?
        "Dark theme enabled." : "Light theme enabled.";
});

// Image preview feature
document.getElementById("imageInput").addEventListener("change", function () {
    const file = this.files[0];
    const preview = document.getElementById("imagePreview");
    const message = document.getElementById("imageMessage");

    if (!file) {
        preview.style.display = "none";
        message.textContent = "No image selected.";
        return;
    }

    if (!file.type.startsWith("image/")) {
        preview.style.display = "none";
        message.textContent = "Please select a valid image file.";
        return;
    }

    preview.src = URL.createObjectURL(file);
    preview.style.display = "block";
    message.textContent = "Image preview:";
});
