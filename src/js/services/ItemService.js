
import { api } from "../api/http.js";
import { endpoints } from "../api/endpoints.js";

export class ItemService {
  static cache = new Map();

  static pendingRequests = new Map();

  constructor(resource = endpoints.cases) {
    this.resource = resource;
  }

  getCacheKey(path, params = {}) {
    const query = new URLSearchParams();

    Object.entries(params)
      .filter(([, value]) => value !== undefined && value !== null)
      .sort(([a], [b]) => a.localeCompare(b))
      .forEach(([key, value]) => {
        query.set(key, String(value));
      });

    const search = query.toString();

    return search ? `${path}?${search}` : path;
  }

  async getCached(path, params = {}) {
    const key = this.getCacheKey(path, params);

    if (ItemService.cache.has(key)) {
      return structuredClone(ItemService.cache.get(key));
    }

    if (ItemService.pendingRequests.has(key)) {
      const data = await ItemService.pendingRequests.get(key);
      return structuredClone(data);
    }

    const request = api.get(path, { params })
      .then((response) => {
        ItemService.cache.set(key, response.data);
        return response.data;
      })
      .finally(() => {
        ItemService.pendingRequests.delete(key);
      });

    ItemService.pendingRequests.set(key, request);

    const data = await request;
    return structuredClone(data);
  }

  async getAll(params = {}) {
    return this.getCached(this.resource, params);
  }

  async getById(id) {
    const path = `${this.resource}/${encodeURIComponent(id)}`;
    return this.getCached(path);
  }

  clearCache() {
    for (const key of ItemService.cache.keys()) {
      if (
        key === this.resource ||
        key.startsWith(`${this.resource}?`) ||
        key.startsWith(`${this.resource}/`)
      ) {
        ItemService.cache.delete(key);
      }
    }
  }

  async create(data) {
    const response = await api.post(this.resource, data);
    this.clearCache();
    return response.data;
  }

  async update(id, data) {
    const path = `${this.resource}/${encodeURIComponent(id)}`;
    const response = await api.patch(path, data);

    this.clearCache();
    return response.data;
  }
}
