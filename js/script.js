const form = document.getElementById("contact-form");
const statusText = document.getElementById("form-status");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    statusText.textContent = "تم استلام رسالتك بنجاح، سنتواصل معك قريباً.";
    form.reset();
  });
}