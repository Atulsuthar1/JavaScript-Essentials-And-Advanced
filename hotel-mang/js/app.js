import { Storage } from './storage.js';

class CustomerFormHandler {
  constructor() {
    this.form = document.getElementById("customerForm");
    this.message = document.getElementById("message");

    this.form.addEventListener("submit", (e) => this.handleSubmit(e));

    // Real-time validation
    this.form.addEventListener("input", (e) => this.validateField(e));
  }

  validateField(e) {
    const field = e.target.value;
    if (!field) e.target.classList.add("is-invalid");
    else e.target.classList.remove("is-invalid");
  }

  validateForm(data) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const today = new Date().toISOString().split("T")[0];

    if (data.name.length < 3) return "Name must be ≥ 3 characters";
    if (!/^\d{10}$/.test(data.phone)) return "Phone must be 10 digits";
    if (!emailRegex.test(data.email)) return "Invalid email";
    if (!data.address) return "Address required";
    if (!/^\d{12}$/.test(data.aadhar)) return "Aadhar must be 12 digits";
    if (data.checkin < today || data.checkout < today) return "Date must be future";
    if (!data.adults || data.adults <= 0) return "Invalid number of adults";
    if (!data.purpose) return "Purpose required";

    return null;
  }

  saveToLocalStorage(data) {
    const existing = Storage.getItem("customers");
    existing.push(data);
    Storage.setItem("customers", existing);
  }

  clearForm() {
    this.form.reset();
  }

  showMessage(msg, type = "success") {
    this.message.innerHTML = `<div class="alert alert-${type}">${msg}</div>`;
  }

  handleSubmit(e) {
    e.preventDefault();

    const data = {
      name: name.value,
      phone: phone.value,
      email: email.value,
      address: address.value,
      aadhar: aadhar.value,
      checkin: checkin.value,
      checkout: checkout.value,
      adults: adults.value,
      purpose: purpose.value
    };

    const error = this.validateForm(data);

    if (error) {
      this.showMessage(error, "danger");
      return;
    }

    this.saveToLocalStorage(data);
    this.showMessage("Data Saved Successfully");
    this.clearForm();
  }
}

new CustomerFormHandler();