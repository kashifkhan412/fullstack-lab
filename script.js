const form = document.getElementById("joinForm");

const fields = {
  name: document.getElementById("name"),
  email: document.getElementById("email"),
  phone: document.getElementById("phone"),
  password: document.getElementById("password"),
  confirm: document.getElementById("confirm"),
  terms: document.getElementById("terms"),
};

const successMsg = document.getElementById("successMsg");

function setError(id, message) {
  document.getElementById(id + "Error").textContent = message;
}

function clearErrors() {
  ["name", "email", "phone", "password", "confirm", "terms"].forEach((id) =>
    setError(id, "")
  );
  successMsg.textContent = "";
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  clearErrors();

  let valid = true;

  const name = fields.name.value.trim();
  const email = fields.email.value.trim();
  const phone = fields.phone.value.trim();
  const password = fields.password.value;
  const confirm = fields.confirm.value;

  // Name: at least 3 characters
  if (name.length < 3) {
    setError("name", "Name must be at least 3 characters.");
    valid = false;
  }

  // Email: valid format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    setError("email", "Enter a valid email address.");
    valid = false;
  }

  // Phone: 11 digits, starts with 03
  const phoneRegex = /^03\d{9}$/;
  if (!phoneRegex.test(phone)) {
    setError("phone", "Phone must be 11 digits and start with 03.");
    valid = false;
  }

  // Password: 8+ characters with at least one digit
  if (password.length < 8 || !/\d/.test(password)) {
    setError("password", "Password must be 8+ characters with at least one digit.");
    valid = false;
  }

  // Confirm: must match
  if (confirm !== password || confirm === "") {
    setError("confirm", "Passwords do not match.");
    valid = false;
  }

  // Terms must be ticked
  if (!fields.terms.checked) {
    setError("terms", "You must accept the terms.");
    valid = false;
  }

  if (valid) {
    successMsg.textContent = "Welcome to FitZone, " + name;
    form.reset();
  }
});
