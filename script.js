// CraveCraft - script.js
// This one file is used by every page.
// Each feature first checks that its elements exist on the current page,
// so nothing breaks on pages that don't have that feature.


// ---------- 1. Mobile menu toggle (all pages) ----------

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle !== null) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");

        // change the icon between ☰ (open menu) and ✕ (close menu)
        if (navLinks.classList.contains("open")) {
            menuToggle.textContent = "✕";
        } else {
            menuToggle.textContent = "☰";
        }
    });
}


// ---------- 2. "Surprise me" flavour picker (home page) ----------

const surpriseBtn = document.getElementById("surprise-btn");
const surpriseResult = document.getElementById("surprise-result");

const flavours = [
    "Nutella",
    "Lotus Biscoff",
    "Red Velvet",
    "Cookies & Cream",
    "Milk Chocolate",
    "Pistachio",
    "Dark Chocolate Chip",
    "Coffee"
];

if (surpriseBtn !== null) {
    surpriseBtn.addEventListener("click", function () {
        // pick a random position from 0 to (flavours.length - 1)
        const randomIndex = Math.floor(Math.random() * flavours.length);
        const pick = flavours[randomIndex];
        surpriseResult.textContent = `Today you're a ${pick} person! 🍪`;
    });
}


// ---------- 3. Menu filter buttons (menu page) ----------

const filterBar = document.getElementById("filter-bar");
const menuCards = document.querySelectorAll(".menu-card");
const filterButtons = document.querySelectorAll(".filter-btn");

if (filterBar !== null) {
    // event delegation: one listener on the bar handles all the buttons
    filterBar.addEventListener("click", function (e) {
        const clicked = e.target;

        // ignore clicks on the empty space between buttons
        if (!clicked.classList.contains("filter-btn")) {
            return;
        }

        const category = clicked.getAttribute("value");

        // move the "active" colour to the clicked button
        for (const button of filterButtons) {
            button.classList.remove("active");
        }
        clicked.classList.add("active");

        // show the cards that match, hide the rest
        for (const card of menuCards) {
            if (category === "all" || card.classList.contains(category)) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        }
    });
}


// ---------- 4. Feedback form (feedback page) ----------

const feedbackForm = document.getElementById("feedback-form");
const ratingText = document.getElementById("rating-text");
const ratingWords = { 1: "Not great", 2: "Could be better", 3: "Good", 4: "Really good", 5: "Loved it!" };

// builds the feedback message from what the customer filled in
function buildFeedback() {
    const name = document.getElementById("fb-name").value.trim();
    const picked = document.querySelector('input[name="rating"]:checked');
    const stars = picked ? Number(picked.value) : 0;
    const items = [];
    for (const box of document.querySelectorAll("#fb-items input:checked")) {
        items.push(box.value);
    }
    const comment = document.getElementById("fb-comment").value.trim();
    return "Hi CraveCraft! Here's my feedback.\n" +
        "Name: " + name + "\n" +
        "Rating: " + "★".repeat(stars) + " (" + stars + "/5)\n" +
        "Tried: " + (items.length ? items.join(", ") : "Not mentioned") + "\n" +
        "Comments: " + comment;
}

if (feedbackForm !== null) {
    // show a word next to the stars as the customer picks a rating
    for (const star of document.querySelectorAll('input[name="rating"]')) {
        star.addEventListener("change", function () {
            ratingText.textContent = ratingWords[star.value];
        });
    }

    feedbackForm.addEventListener("submit", function (e) {
        e.preventDefault();
        document.getElementById("fb-message").textContent = "Thank you! Opening WhatsApp with your feedback...";
        window.location.href = "https://api.whatsapp.com/send?phone=919833516638&text=" + encodeURIComponent(buildFeedback());
    });

    document.getElementById("fb-email").addEventListener("click", function () {
        if (!feedbackForm.reportValidity()) {
            return;
        }
        window.location.href = "mailto:shwenimehta2@gmail.com?subject=" + encodeURIComponent("CraveCraft feedback") + "&body=" + encodeURIComponent(buildFeedback());
        document.getElementById("fb-message").textContent = "Thank you! Your email app will open with your feedback ready to send.";
    });
}


// ---------- 5. Order form helpers (contact page) ----------

const contactForm = document.getElementById("contact-form");
const treatChoices = document.getElementById("treat-choices");
const pickedItems = document.getElementById("picked-items");
const formMessage = document.getElementById("form-message");

// list of the treats the customer has ticked
const picked = [];

if (contactForm !== null) {
    // event delegation: one listener for all the checkboxes
    treatChoices.addEventListener("click", function (e) {
        // only react to the checkbox itself, not the label around it
        if (e.target.getAttribute("type") !== "checkbox") {
            return;
        }

        const treat = e.target.getAttribute("value");

        // if it was already picked, remove it; otherwise add it
        if (picked.includes(treat)) {
            picked.splice(picked.indexOf(treat), 1);
        } else {
            picked.push(treat);
        }

        // build the sentence, e.g. "Cookies, Brownies"
        let list = "";
        for (let i = 0; i < picked.length; i++) {
            list += picked[i];
            if (i < picked.length - 1) {
                list += ", ";
            }
        }

        if (picked.length === 0) {
            pickedItems.textContent = "";
        } else {
            pickedItems.textContent = `Yum! You picked: ${list}`;
        }
    });

    // build the order and open WhatsApp with it ready to send
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const occasion = document.querySelector('input[name="occasion"]:checked');
        const order = "Hi CraveCraft! I'd like to place an order.\n" +
            "Name: " + document.getElementById("name").value.trim() + "\n" +
            "Email: " + document.getElementById("email").value.trim() + "\n" +
            "Phone: " + document.getElementById("phone").value.trim() + "\n" +
            "Treats: " + (picked.length ? picked.join(", ") : "Not sure yet") + "\n" +
            "Occasion: " + (occasion ? occasion.value : "-") + "\n" +
            "Quantity: " + document.getElementById("quantity").value + "\n" +
            "Needed by: " + document.getElementById("date").value.trim() + "\n" +
            "Notes: " + (document.getElementById("message").value.trim() || "-");
        formMessage.textContent = "Thank you! Opening WhatsApp with your order... 🎉";
        // open WhatsApp in this tab (pop-up blockers can stop a new tab from opening)
        window.location.href = "https://api.whatsapp.com/send?phone=919833516638&text=" + encodeURIComponent(order);
    });
}
