// Get main menu elements
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

// Add click listener for the hamburger icon
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// --- Mobile Dropdown Logic ---

// Get the "Order Online" button
const orderButton = document.querySelector(".order-button");

orderButton.addEventListener("click", (e) => {
    // Check if we are in mobile view (hamburger is visible)
    if (hamburger.offsetParent !== null) {
        // Prevent the link from jumping to the top of the page
        e.preventDefault();
        
        // Find the parent list item (which has the .dropdown class)
        const dropdownParent = orderButton.parentElement;
        
        // Toggle an 'active' class on the parent item to show/hide the menu
        dropdownParent.classList.toggle("active");
    }
});

// Close the main menu ONLY when a *regular* nav link is clicked
document.querySelectorAll(".nav-link:not(.order-button)").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
    
    // Also remove the 'active' class from the dropdown if it's open
    document.querySelector(".dropdown").classList.remove("active");
}));
AOS.init({
    duration: 800, // Animation duration in milliseconds
    once: true, // Only animate once
    offset: 50 // Animate when 50px past the element
});