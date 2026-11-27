
// CampusCare Lost & Found Feature

let items = JSON.parse(
    localStorage.getItem("campusItems") || "[]"
);

function addItem() {
    let name = document.getElementById("itemName").value;
    let type = document.getElementById("itemType").value;
    let description = document.getElementById("itemDescription").value;

    if (name === "" || description === "") {
        alert("Please fill all the details!");
        return;
    }

    let item = {
        name: name,
        type: type,
        description: description
    };

    items.push(item);
    localStorage.setItem("campusItems", JSON.stringify(items));

    displayItems();

    document.getElementById("itemName").value = "";
    document.getElementById("itemDescription").value = "";

    alert("Your item has been submitted successfully!");
}

function displayItems() {
    let list = document.getElementById("itemList");

    list.innerHTML = "";

    items.forEach(function(item) {
        let card = document.createElement("div");

        card.className = "service-card";

        let heading = document.createElement("h3");
        heading.textContent = item.name;

        let category = document.createElement("p");
        category.textContent = item.type;

        let details = document.createElement("p");
        details.textContent = item.description;

        card.appendChild(heading);
        card.appendChild(category);
        card.appendChild(details);

        list.appendChild(card);
    });
}

function submitFeedback() {
    let name = document.getElementById("studentName").value;
    let type = document.getElementById("feedbackType").value;
    let message = document.getElementById("feedbackMessage").value;

    if (name.trim() === "" || message.trim() === "") {
        alert("Please fill all details!");
        return;
    }

let savedFeedback = JSON.parse(
    localStorage.getItem("campusFeedback") || "[]"
);

savedFeedback.push({
    name: name,
    type: type,
    message: message
});

localStorage.setItem(
    "campusFeedback",
    JSON.stringify(savedFeedback)
);

    let feedback = document.createElement("div");
    feedback.className = "feedback-item";

    let heading = document.createElement("h3");
    heading.textContent = name + " - " + type;

    let content = document.createElement("p");
    content.textContent = message;

    feedback.appendChild(heading);
    feedback.appendChild(content);

    document.getElementById("feedbackList").appendChild(feedback);

    document.getElementById("studentName").value = "";
    document.getElementById("feedbackMessage").value = "";

    alert("Feedback submitted successfully!");
}

let oldFeedback = JSON.parse(
    localStorage.getItem("campusFeedback") || "[]"
);

oldFeedback.forEach(function(item) {
    let feedback = document.createElement("div");
    feedback.className = "feedback-item";

    let heading = document.createElement("h3");
    heading.textContent = item.name + " - " + item.type;

    let content = document.createElement("p");
    content.textContent = item.message;

    feedback.appendChild(heading);
    feedback.appendChild(content);

    document.getElementById("feedbackList").appendChild(feedback);
});
displayItems();

function sendMessage() {
    let name = document.getElementById("contactName").value;
    let email = document.getElementById("contactEmail").value;
    let message = document.getElementById("contactMessage").value;

    if (name.trim() === "" ||
        email.trim() === "" ||
        message.trim() === "") {
        alert("Please fill all details!");
        return;
    }

    alert("Thank you! Your message has been submitted.");

    document.getElementById("contactName").value = "";
    document.getElementById("contactEmail").value = "";
    document.getElementById("contactMessage").value = "";
}
