
export class ListView {
  constructor(container) {
    if (!container) {
      throw new Error("ListView container not found");
    }

    this.container = container;
  }

  render(items) {
    this.container.replaceChildren();

    if (!Array.isArray(items) || items.length === 0) {
      const message = document.createElement("p");
      message.className = "cases-grid__empty";
      message.textContent = "No case studies found.";

      this.container.append(message);
      return;
    }

    const fragment = document.createDocumentFragment();

    items.forEach((item) => {
      fragment.append(this.createCard(item));
    });

    this.container.append(fragment);
  }

  createCard(item) {
    const article = document.createElement("article");
    article.className = "case-card";

    const imageWrapper = document.createElement("div");
    imageWrapper.className = "case-card__image";

    const image = document.createElement("img");
    image.src = this.getIcon(item.serviceId);
    image.alt = "";
    image.width = 48;
    image.height = 48;

    imageWrapper.append(image);

    const category = document.createElement("p");
    category.className = "case-card__category";
    category.textContent = item.industry;

    const title = document.createElement("h2");
    title.className = "case-card__title";
    title.textContent = item.title;

    const description = document.createElement("p");
    description.className = "case-card__description";
    description.textContent = item.summary;

    const link = document.createElement("a");
    link.className = "case-card__link";
    link.href = `#/item/${encodeURIComponent(item.id)}`;
    link.textContent = "View Case Study";
    link.setAttribute(
      "aria-label",
      `View case study: ${item.title}`
    );

    article.append(
      imageWrapper,
      category,
      title,
      description,
      link
    );

    return article;
  }

  getIcon(serviceId) {
    const icons = {
      1: "consulting.svg",
      2: "migration.svg",
      3: "development.svg",
      4: "transformation.svg"
    };

    const icon = icons[serviceId] || "consulting.svg";

    return `${import.meta.env.BASE_URL}images/icons/${icon}`;
  }

  showLoading() {
    this.container.replaceChildren();

    const message = document.createElement("p");
    message.className = "cases-grid__loading";
    message.setAttribute("role", "status");
    message.textContent = "Loading case studies...";

    this.container.append(message);
  }

  showError(message = "Failed to load case studies.") {
    this.container.replaceChildren();

    const error = document.createElement("p");
    error.className = "cases-grid__error";
    error.setAttribute("role", "alert");
    error.textContent = message;

    this.container.append(error);
  }
}
