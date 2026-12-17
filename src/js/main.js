
import "../styles/main.scss";
import { initCaseStudies } from "./pages/caseStudies.js";
import { initContact } from "./pages/contact.js";

document.addEventListener("DOMContentLoaded", () => {
  initCaseStudies();
  initContact();
});
