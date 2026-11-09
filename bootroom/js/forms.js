/* forms.js - enquiry page and contact page.
   Both forms use HTML5 validation attributes (required, type, minlength, pattern,
   min and max) and this script turns the browser's checks into error messages
   shown under each field (MDN Web Docs 2024a). */

const SHOP_EMAIL = "BootRoom@Sports.co.za"; // where the contact form email is addressed

// There is no server behind this site, so the contact form builds an email instead.
// If a form service such as Formspree is set up later, put its URL here and the form
// will send with fetch() (AJAX). The same address then has to be added to connect-src
// in the Content-Security-Policy tag on contact.html.
const FORM_ENDPOINT = "";

const BULK_LIMIT = 10;     // more than this many of one item gets a discount
const BULK_DISCOUNT = 0.1; // 10%

/* ---------- Shared validation helpers ---------- */

// Show an error under a field and mark the field as invalid for screen readers
function showError(field, message) {
  field.setAttribute("aria-invalid", "true");
  document.getElementById(field.id + "-error").textContent = message;
}

function clearError(field) {
  field.removeAttribute("aria-invalid");
  document.getElementById(field.id + "-error").textContent = "";
}

// HTML5 attributes cannot check a South African phone number with spaces in it,
// so this sets a custom error on the field when the number is wrong.
function checkPhone(field) {
  const digits = field.value.replace(/[\s-]/g, "");
  if (digits !== "" && !/^(\+27|0)\d{9}$/.test(digits)) {
    field.setCustomValidity("Enter a South African number like 012 966 4576 or +27 12 966 4576.");
  } else {
    field.setCustomValidity("");
  }
}

// Pick the message that matches whatever HTML5 validation found wrong
function getMessage(field) {
  const state = field.validity;
  const label = field.dataset.label || "this field";

  if (state.valueMissing) {
    if (field.tagName === "SELECT") return "Please choose " + label + ".";
    if (field.type === "number") return "Please enter " + label + ".";
    return "Please fill in " + label + ".";
  }
  if (state.typeMismatch) return "Enter a valid email address, like name@example.com.";
  if (state.patternMismatch) return field.dataset.patternMessage || "That format is not valid.";
  if (state.tooShort) return "Please write at least " + field.minLength + " characters.";
  if (state.tooLong) return "Please keep it under " + field.maxLength + " characters.";
  if (state.badInput) return "Please enter a number.";
  if (state.rangeUnderflow) return field.dataset.minMessage || "That number or date is too low.";
  if (state.rangeOverflow) return field.dataset.maxMessage || "That number is too high.";
  if (state.customError) return field.validationMessage;
  return "That value is not valid.";
}

// Check one field. Returns true when it is fine.
function validateField(field) {
  if (field.id === "phone") checkPhone(field);

  if (field.checkValidity()) {
    clearError(field);
    return true;
  }
  showError(field, getMessage(field));
  return false;
}

// Check every field in a form. Moves focus to the first bad one so keyboard and
// screen reader users land on it.
function validateForm(form) {
  const fields = Array.from(form.elements).filter(function (el) {
    return el.matches("input, select, textarea");
  });

  let firstBad = null;
  fields.forEach(function (field) {
    if (!validateField(field) && !firstBad) {
      firstBad = field;
    }
  });

  if (firstBad) firstBad.focus();
  return firstBad === null;
}

// Wire up the live checking: when someone leaves a field it is checked, and
// once a field is showing an error it is re-checked on every keystroke.
function watchFields(form) {
  // Turn off the browser's own pop-up bubbles so our messages show instead.
  // Done here and not in the HTML so the form still validates if JavaScript is off.
  form.noValidate = true;

  Array.from(form.elements).forEach(function (field) {
    if (!field.matches("input, select, textarea")) return;

    field.addEventListener("blur", function () {
      validateField(field);
    });
    field.addEventListener("input", function () {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });
}

// Clear the status area and return it, ready to be filled with new content
function resetStatus(id) {
  const box = document.getElementById(id);
  box.replaceChildren();
  box.className = "";
  return box;
}

/* ---------- Enquiry form ---------- */

const enquiryForm = document.getElementById("enquiry-form");

// Add n working days (Monday to Friday) to a date
function addWorkingDays(start, n) {
  const date = new Date(start);
  while (n > 0) {
    date.setDate(date.getDate() + 1);
    if (date.getDay() !== 0 && date.getDay() !== 6) n--;
  }
  return date;
}

function formatRand(amount) {
  return "R" + amount.toLocaleString("en-ZA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatDate(date) {
  return date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
}

// Today as yyyy-mm-dd, which is the format a date input uses for its min attribute
function todayAsInputValue() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return now.getFullYear() + "-" + month + "-" + day;
}

// Build a two-cell table row for the quote
function quoteRow(label, value) {
  const row = document.createElement("tr");
  const th = document.createElement("th");
  th.scope = "row";
  th.textContent = label;
  const td = document.createElement("td");
  td.textContent = value;
  row.append(th, td);
  return row;
}

// Work out the price and availability and show them under the form
function showQuote(form, product) {
  const quantity = Number(form.elements.quantity.value);
  const neededBy = form.elements["needed-by"].value;
  const name = form.elements.name.value.trim();

  const subtotal = product.price * quantity;
  const discount = quantity > BULK_LIMIT ? subtotal * BULK_DISCOUNT : 0;
  const total = subtotal - discount;

  // in stock means ready in 2 working days, otherwise the rest comes from the supplier
  const enoughStock = quantity <= product.stock;
  const readyDate = addWorkingDays(new Date(), enoughStock ? 2 : 7);

  const box = resetStatus("form-status");
  box.className = "form-status";

  const heading = document.createElement("h2");
  heading.textContent = "Your quote, " + name;
  heading.tabIndex = -1; // so focus can be moved here after submitting

  const table = document.createElement("table");
  const body = document.createElement("tbody");
  body.append(
    quoteRow("Item", product.name + " (" + product.sizes + ")"),
    quoteRow("Price each", formatRand(product.price)),
    quoteRow("Quantity", String(quantity)),
    quoteRow("Subtotal", formatRand(subtotal))
  );
  if (discount > 0) {
    body.append(quoteRow("Bulk discount (10%)", "-" + formatRand(discount)));
  }
  body.append(quoteRow("Total including VAT", formatRand(total)));
  table.append(body);

  const stockText = document.createElement("p");
  if (enoughStock) {
    stockText.textContent = "Availability: all " + quantity + " are in stock. They can be ready for collection by " + formatDate(readyDate) + ".";
  } else {
    stockText.textContent = "Availability: we have " + product.stock + " in stock now. The other " +
      (quantity - product.stock) + " come from our supplier, so the full order would be ready by about " + formatDate(readyDate) + ".";
  }

  box.append(heading, table, stockText);

  // compare the date they need it by with when we can have it ready
  if (neededBy) {
    const needed = new Date(neededBy + "T00:00:00");
    const dateText = document.createElement("p");
    if (needed < new Date(readyDate.toDateString())) {
      dateText.textContent = "Your date of " + formatDate(needed) + " is earlier than we can manage for this order. Phone us on 012 966 4576 and we will see what we can do.";
    } else {
      dateText.textContent = "That fits your date of " + formatDate(needed) + ".";
    }
    box.append(dateText);
  }

  const note = document.createElement("p");
  note.textContent = "This is an estimate. We will confirm it by email at " + form.elements.email.value.trim() + " within two working days.";
  box.append(note);

  heading.focus();
}

async function startEnquiry() {
  const productSelect = enquiryForm.elements.product;

  // The date picker cannot go back in time
  enquiryForm.elements["needed-by"].min = todayAsInputValue();

  // Fill the product list from the JSON file so it always matches the products page
  const products = await loadProducts();
  products.forEach(function (product) {
    const option = document.createElement("option");
    option.value = product.id;
    option.textContent = product.name + " (R" + product.price + ")";
    productSelect.append(option);
  });

  watchFields(enquiryForm);

  enquiryForm.addEventListener("submit", async function (event) {
    event.preventDefault(); // handle it here instead of reloading the page

    if (!validateForm(enquiryForm)) {
      resetStatus("form-status");
      return;
    }

    // Ask for fresh product data each time so the stock figure is current
    const latest = await loadProducts();
    const chosen = latest.find(function (p) { return p.id === productSelect.value; });

    if (!chosen) {
      const box = resetStatus("form-status");
      box.className = "form-status problem";
      box.textContent = "Sorry, we could not find that product. Please pick another one.";
      return;
    }

    showQuote(enquiryForm, chosen);
  });
}

if (enquiryForm) {
  startEnquiry();
}

/* ---------- Contact form ---------- */

const contactForm = document.getElementById("contact-form");

// Put the finished email on screen with a link that opens the visitor's email app
function showEmailPreview(data) {
  const subject = "Website message: " + data.topic + " from " + data.name;
  const body =
    "Name: " + data.name + "\n" +
    "Email: " + data.email + "\n" +
    "Phone: " + (data.phone || "not given") + "\n" +
    "Message type: " + data.topic + "\n\n" +
    data.message;

  const box = resetStatus("form-status");
  box.className = "form-status";

  const heading = document.createElement("h2");
  heading.textContent = "Your email is ready";
  heading.tabIndex = -1;

  const intro = document.createElement("p");
  intro.textContent = "Check it over, then press the button. It opens in your email app, addressed to " + SHOP_EMAIL + ". Nothing is sent until you press send there.";

  const preview = document.createElement("div");
  preview.className = "email-preview";
  preview.textContent = "To: " + SHOP_EMAIL + "\nSubject: " + subject + "\n\n" + body;

  const link = document.createElement("a");
  link.className = "button";
  link.href = "mailto:" + SHOP_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  link.textContent = "Open in my email app";

  const spacer = document.createElement("p");
  spacer.append(link);

  box.append(heading, intro, preview, spacer);
  heading.focus();
}

// Send the form data to a form service with fetch, if an endpoint has been set
async function sendWithAjax(data) {
  const response = await fetch(FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify(data)
  });
  if (!response.ok) {
    throw new Error("Server answered with status " + response.status);
  }
}

if (contactForm) {
  watchFields(contactForm);

  // Live character count under the message box
  const messageBox = contactForm.elements.message;
  const counter = document.getElementById("message-count");
  messageBox.addEventListener("input", function () {
    counter.textContent = messageBox.value.length + " / " + messageBox.maxLength;
  });

  contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!validateForm(contactForm)) {
      resetStatus("form-status");
      return;
    }

    const data = {
      name: contactForm.elements.name.value.trim(),
      email: contactForm.elements.email.value.trim(),
      phone: contactForm.elements.phone.value.trim(),
      topic: contactForm.elements.topic.value,
      message: messageBox.value.trim()
    };

    if (FORM_ENDPOINT) {
      try {
        await sendWithAjax(data);
        const box = resetStatus("form-status");
        box.className = "form-status";
        box.textContent = "Thanks " + data.name + ", your message has been sent. We reply within two working days.";
        contactForm.reset();
        counter.textContent = "0 / " + messageBox.maxLength;
        return;
      } catch (error) {
        console.warn("AJAX send failed, falling back to email.", error);
      }
    }

    showEmailPreview(data);
  });
}
