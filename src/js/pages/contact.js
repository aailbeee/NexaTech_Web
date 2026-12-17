
import { endpoints } from "../api/endpoints.js";
import { ItemService } from "../services/ItemService.js";

export function initContact() {
  const form = document.querySelector(".contact-form");

  if (!form) {
    return;
  }

  const submitButton = form.querySelector(".contact-form__button");
  const status = form.querySelector(".contact-form__status");
  const service = new ItemService(endpoints.contacts);

  let isSubmitting = false;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);

    const name = String(formData.get("fullName") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (
      name.length < 2 ||
      subject.length < 3 ||
      message.length < 10
    ) {
      status.textContent =
        "Please complete all fields with valid information.";
      status.className =
        "contact-form__status contact-form__status--error";
      return;
    }

    const contact = {
      name,
      email,
      subject,
      message,
      date: new Date().toISOString().slice(0, 10)
    };

    isSubmitting = true;
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    status.className = "contact-form__status";
    status.textContent = "Sending your message...";

    try {
      await service.create(contact);

      form.reset();

      status.className =
        "contact-form__status contact-form__status--success";
      status.textContent =
        "Your message has been sent successfully!";
    } catch (error) {
      console.error("Failed to send contact message:", error);

      status.className =
        "contact-form__status contact-form__status--error";
      status.textContent =
        "Unable to send your message. Please try again.";
    } finally {
      isSubmitting = false;
      submitButton.disabled = false;
      submitButton.textContent = "Send Message";
    }
  });
}
