const form = document.querySelector("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const pickupInput = document.getElementById("pickup");
const requestType = document.getElementById("request-type");
const detailsInput = document.getElementById("details");

const bakeryProducts = [
  "Fresh Bread",
  "Pastries",
  "Cakes"
];

const savedCustomer = {
  name: localStorage.getItem("customerName") || "",
  email: localStorage.getItem("customerEmail") || ""
};

function createMessage(element, message, color) {
  let messageElement = element.nextElementSibling;

  if (!messageElement || !messageElement.classList.contains("validation-message")) {
    messageElement = document.createElement("p");
    messageElement.classList.add("validation-message");
    element.insertAdjacentElement("afterend", messageElement);
  }

  messageElement.textContent = message;
  messageElement.style.color = color;
}

function clearMessage(element) {
  const messageElement = element.nextElementSibling;

  if (messageElement && messageElement.classList.contains("validation-message")) {
    messageElement.textContent = "";
  }
}

function validateName() {
  if (nameInput.value.trim().length < 2) {
    createMessage(nameInput, "Please enter at least 2 characters for your name.", "red");
    return false;
  }

  clearMessage(nameInput);
  return true;
}

function validateEmail() {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(emailInput.value.trim())) {
    createMessage(emailInput, "Please enter a valid email address.", "red");
    return false;
  }

  clearMessage(emailInput);
  return true;
}

function saveCustomerData() {
  localStorage.setItem("customerName", nameInput.value);
  localStorage.setItem("customerEmail", emailInput.value);
  localStorage.setItem("requestType", requestType.value);
}

function loadCustomerData() {
  nameInput.value = localStorage.getItem("customerName") || "";
  emailInput.value = localStorage.getItem("customerEmail") || "";

  const savedRequest = localStorage.getItem("requestType");

  if (savedRequest) {
    requestType.value = savedRequest;
  }
}

  const savedRequest = localStorage.getItem("requestType");

  if (savedRequest) {
    requestType.value = savedRequest;
  }
}

function showRequestSummary() {
  let summary = document.getElementById("request-summary");

  if (!summary) {
    summary = document.createElement("div");
    summary.id = "request-summary";
    form.appendChild(summary);
  }

  const typeText =
    requestType.value === "preorder"
      ? "Pre-order"
      : requestType.value === "question"
      ? "General Question"
      : "No request type selected";

  summary.innerHTML = `
    <h3>Request Summary</h3>
    <p><strong>Name:</strong> ${nameInput.value || "Not entered"}</p>
    <p><strong>Request Type:</strong> ${typeText}</p>
    <p><strong>Pickup Date:</strong> ${pickupInput.value || "Not selected"}</p>
    <p><strong>Bakery Categories:</strong> ${bakeryProducts.join(", ")}</p>
  `;
}

requestType.addEventListener("change", function () {
  showRequestSummary();
  saveCustomerData();
});

pickupInput.addEventListener("change", showRequestSummary);
nameInput.addEventListener("input", showRequestSummary);
nameInput.addEventListener("input", saveCustomerData);
emailInput.addEventListener("input", saveCustomerData);
form.addEventListener("submit", function (event) {
  const nameIsValid = validateName();
  const emailIsValid = validateEmail();

  if (!nameIsValid || !emailIsValid) {
    event.preventDefault();
    return;
  }

  event.preventDefault();
  saveCustomerData();
  showRequestSummary();

  alert("Thank you! Your request has been reviewed and your information was saved in this browser.");
});

loadCustomerData();
showRequestSummary();
