
export class Paginator {
  constructor(container, onPageChange, pageSize = 4) {
    if (!container) {
      throw new Error("Paginator container not found");
    }

    this.container = container;
    this.onPageChange = onPageChange;
    this.pageSize = pageSize;
    this.currentPage = 1;
    this.totalItems = 0;
  }

  get totalPages() {
    return Math.max(
      1,
      Math.ceil(this.totalItems / this.pageSize)
    );
  }

  getPageItems(items) {
    const start = (this.currentPage - 1) * this.pageSize;
    return items.slice(start, start + this.pageSize);
  }

  render(totalItems, currentPage = 1) {
    this.totalItems = totalItems;
    this.currentPage = Math.min(
      Math.max(1, currentPage),
      this.totalPages
    );

    this.container.replaceChildren();

    if (this.totalPages <= 1) {
      return;
    }

    const navigation = document.createElement("nav");
    navigation.className = "pagination";
    navigation.setAttribute("aria-label", "Case studies pagination");

    const previous = this.createButton(
      "Previous",
      this.currentPage - 1,
      this.currentPage === 1
    );
    navigation.append(previous);

    for (let page = 1; page <= this.totalPages; page += 1) {
      const button = this.createButton(
        String(page),
        page,
        false
      );

      if (page === this.currentPage) {
        button.classList.add("pagination__button--active");
        button.setAttribute("aria-current", "page");
      }

      navigation.append(button);
    }

    const next = this.createButton(
      "Next",
      this.currentPage + 1,
      this.currentPage === this.totalPages
    );
    navigation.append(next);

    this.container.append(navigation);
  }

  createButton(label, page, disabled) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "pagination__button";
    button.textContent = label;
    button.disabled = disabled;

    button.addEventListener("click", () => {
      if (page !== this.currentPage && !button.disabled) {
        this.onPageChange(page);
      }
    });

    return button;
  }
}
