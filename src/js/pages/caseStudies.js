
import { endpoints } from "../api/endpoints.js";
import { ItemService } from "../services/ItemService.js";
import { ListView } from "../components/ListView.js";
import { Paginator } from "../components/Paginator.js";
import { HashRouter } from "../router/HashRouter.js";

export async function initCaseStudies() {
  const listSection = document.querySelector("#cases-list");
  const detailsSection = document.querySelector("#case-details");
  const container = document.querySelector(".cases-grid__list");
  const paginationContainer = document.querySelector(
    ".cases-grid__pagination"
  );
  const detailsContainer = document.querySelector(
    ".project-highlights__list"
  );

  if (
    !listSection ||
    !detailsSection ||
    !container ||
    !paginationContainer ||
    !detailsContainer
  ) {
    return;
  }

  const service = new ItemService(endpoints.cases);
  const listView = new ListView(container);
  const likedCases = new Set();

  const state = {
    cases: [],
    search: "",
    industry: "all",
    sort: "rating-desc",
    page: 1
  };

  let routeRequestId = 0;

  const filters = document.createElement("div");
  filters.className = "case-filters";

  filters.innerHTML = `
    <div class="case-filters__field case-filters__field--search">
      <label for="cases-search">Search projects</label>
      <input
        id="cases-search"
        type="search"
        placeholder="Search case studies..."
        autocomplete="off"
      >
    </div>

    <div class="case-filters__field">
      <label for="cases-industry">Industry</label>
      <select id="cases-industry">
        <option value="all">All industries</option>
      </select>
    </div>

    <div class="case-filters__field">
      <label for="cases-sort">Sort by</label>
      <select id="cases-sort">
        <option value="rating-desc">Highest rating</option>
        <option value="rating-asc">Lowest rating</option>
        <option value="title-asc">Title A-Z</option>
        <option value="title-desc">Title Z-A</option>
      </select>
    </div>
  `;

  listSection.prepend(filters);

  const searchInput = filters.querySelector("#cases-search");
  const industrySelect = filters.querySelector("#cases-industry");
  const sortSelect = filters.querySelector("#cases-sort");

  const resultCount = document.createElement("p");
  resultCount.className = "case-filters__count";
  resultCount.setAttribute("role", "status");
  filters.after(resultCount);

  const paginator = new Paginator(
    paginationContainer,
    (page) => {
      state.page = page;
      renderPage();
    },
    4
  );

  function getFilteredCases() {
    const search = state.search.toLowerCase();

    const filtered = state.cases.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search) ||
        item.summary.toLowerCase().includes(search);

      const matchesIndustry =
        state.industry === "all" ||
        item.industry === state.industry;

      return matchesSearch && matchesIndustry;
    });

    filtered.sort((a, b) => {
      switch (state.sort) {
        case "rating-asc":
          return a.rating - b.rating;

        case "title-asc":
          return a.title.localeCompare(b.title);

        case "title-desc":
          return b.title.localeCompare(a.title);

        default:
          return b.rating - a.rating;
      }
    });

    return filtered;
  }

  function renderPage() {
    const filteredCases = getFilteredCases();

    paginator.render(filteredCases.length, state.page);
    state.page = paginator.currentPage;

    listView.render(paginator.getPageItems(filteredCases));

    resultCount.textContent =
      `${filteredCases.length} case studies found`;
  }

  function updateFilters() {
    state.page = 1;
    renderPage();
  }

  searchInput.addEventListener("input", (event) => {
    state.search = event.target.value.trim();
    updateFilters();
  });

  industrySelect.addEventListener("change", (event) => {
    state.industry = event.target.value;
    updateFilters();
  });

  sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;
    updateFilters();
  });

  function createTextElement(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text ?? "";
    return element;
  }

  function createResult(title, description) {
    const wrapper = document.createElement("div");
    wrapper.className = "project-detail__result";

    const heading = createTextElement(
      "h4",
      "project-detail__subtitle",
      title
    );

    const text = createTextElement(
      "p",
      "project-detail__text",
      description
    );

    wrapper.append(heading, text);
    return wrapper;
  }

  function createLikeControl(item) {
    const wrapper = document.createElement("div");
    wrapper.className = "project-detail__likes";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "project-detail__like-button";

    const status = createTextElement(
      "p",
      "project-detail__like-status",
      ""
    );

    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");

    let currentLikes = Number(item.likes) || 0;
    let isPending = false;

    function updateButton() {
      const liked = likedCases.has(item.id);

      button.textContent = `♥ ${currentLikes} Likes`;
      button.disabled = liked || isPending;
      button.setAttribute("aria-pressed", String(liked));

      button.classList.toggle(
        "project-detail__like-button--liked",
        liked
      );
    }

    updateButton();

    button.addEventListener("click", async () => {
      if (isPending || likedCases.has(item.id)) {
        return;
      }

      const previousLikes = currentLikes;

      isPending = true;
      currentLikes = previousLikes + 1;

      updateButton();
      status.textContent = "Saving your like...";

      try {
        const updated = await service.update(item.id, {
          likes: currentLikes
        });

        currentLikes = Number(updated.likes);
        likedCases.add(item.id);

        item.likes = currentLikes;

        const localCase = state.cases.find(
          (caseItem) => caseItem.id === item.id
        );

        if (localCase) {
          localCase.likes = currentLikes;
        }

        status.textContent = "Thanks for your like!";
      } catch (error) {
        console.error("Failed to save like:", error);

        currentLikes = previousLikes;
        status.textContent =
          "Could not save your like. Please try again.";
      } finally {
        isPending = false;
        updateButton();
      }
    });

    wrapper.append(button, status);
    return wrapper;
  }

  function createProjectDetail(item) {
    const article = document.createElement("article");
    article.className = "project-detail";

    const number = createTextElement(
      "p",
      "project-detail__number",
      `PROJECT ${String(item.id).padStart(2, "0")}`
    );

    const title = createTextElement(
      "h3",
      "project-detail__title",
      item.title
    );

    const industry = createTextElement(
      "p",
      "project-detail__number",
      item.industry
    );

    const description = createTextElement(
      "p",
      "project-detail__description",
      item.summary
    );

    const results = document.createElement("div");
    results.className = "project-detail__results";

    results.append(
      createResult("Solution", item.solution),
      createResult("Outcome", item.outcome)
    );

    const rating = createTextElement(
      "p",
      "project-detail__rating",
      `Rating: ${item.rating} / 5`
    );

    const likes = createLikeControl(item);

    article.append(
      number,
      title,
      industry,
      description,
      results,
      rating,
      likes
    );

    return article;
  }

  async function showRoute(route) {
    const requestId = ++routeRequestId;

    document.body.classList.toggle(
      "case-details-open",
      route.name !== "list"
    );

    if (route.name === "list") {
      detailsSection.hidden = true;
      listSection.hidden = false;

      renderPage();
      return;
    }

    listSection.hidden = true;
    detailsSection.hidden = false;
    detailsContainer.replaceChildren();

    if (route.name !== "item") {
      detailsContainer.append(
        createTextElement(
          "p",
          "project-highlights__error",
          "Page not found."
        )
      );
      return;
    }

    const loading = createTextElement(
      "p",
      "project-highlights__loading",
      "Loading project details..."
    );

    loading.setAttribute("role", "status");
    detailsContainer.append(loading);

    try {
      const item = await service.getById(route.id);

      if (requestId !== routeRequestId) {
        return;
      }

      detailsContainer.replaceChildren(
        createProjectDetail(item)
      );
    } catch (error) {
      if (requestId !== routeRequestId) {
        return;
      }

      console.error("Failed to load project details:", error);

      const message = createTextElement(
        "p",
        "project-highlights__error",
        "Unable to load this case study."
      );

      message.setAttribute("role", "alert");
      detailsContainer.replaceChildren(message);
    }
  }

  const router = new HashRouter(showRoute);

  listView.showLoading();

  try {
    state.cases = await service.getAll();

    const industries = [
      ...new Set(state.cases.map((item) => item.industry))
    ].sort();

    industries.forEach((industry) => {
      const option = document.createElement("option");
      option.value = industry;
      option.textContent = industry;
      industrySelect.append(option);
    });

    renderPage();
  } catch (error) {
    console.error("Failed to load case studies:", error);
    listView.showError();
    paginationContainer.replaceChildren();
    resultCount.textContent = "Unable to load projects.";
  }

  router.start();
}
