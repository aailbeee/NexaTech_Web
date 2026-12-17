
export class HashRouter {
  constructor(onRouteChange) {
    if (typeof onRouteChange !== "function") {
      throw new Error("Route change handler must be a function");
    }

    this.onRouteChange = onRouteChange;
    this.handleHashChange = this.handleHashChange.bind(this);
  }

  getCurrentRoute() {
    const hash = window.location.hash || "#/list";

    if (hash === "#/list") {
      return {
        name: "list",
        id: null
      };
    }

    const itemMatch = hash.match(/^#\/item\/(\d+)$/);

    if (itemMatch) {
      return {
        name: "item",
        id: Number(itemMatch[1])
      };
    }

    return {
      name: "notFound",
      id: null
    };
  }

  handleHashChange() {
    const route = this.getCurrentRoute();
    this.onRouteChange(route);
  }

  start() {
    window.addEventListener(
      "hashchange",
      this.handleHashChange
    );

    this.handleHashChange();
  }

  navigate(path) {
    window.location.hash = path;
  }

  destroy() {
    window.removeEventListener(
      "hashchange",
      this.handleHashChange
    );
  }
}
