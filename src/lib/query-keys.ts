/**
 * Central registry of React Query keys.
 * Every `useQuery` / `invalidateQueries` call must use these helpers so a typo
 * can never silently break cache invalidation.
 */
export const queryKeys = {
  profile: ["profile"] as const,

  categories: {
    all: ["categories"] as const,
    list: (page: number, perPage: number, search = "") =>
      ["categories", page, perPage, search] as const,
    detail: (id: number | string) => ["categories", "detail", id] as const,
  },

  governorates: {
    list: (page: number, perPage: number) =>
      ["governorates", page, perPage] as const,
    detail: (id: number | string) => ["governorate", id] as const,
  },

  manufacturers: {
    all: ["manufacturers"] as const,
    list: (page: number, perPage: number, search = "") =>
      ["manufacturers", page, perPage, search] as const,
    detail: (id: number | string) => ["manufacturer", id] as const,
  },

  notifications: {
    all: ["notifications"] as const,
    list: (page: number, perPage: number) =>
      ["notifications", page, perPage] as const,
    mine: ["my-notifications"] as const,
    myList: (page: number, perPage: number) =>
      ["my-notifications", page, perPage] as const,
    myDetailAll: ["my-notification"] as const,
    myDetail: (id: number | string) => ["my-notification", id] as const,
    unreadCount: ["my-notifications-unread-count"] as const,
  },

  orders: {
    all: ["orders"] as const,
    list: (filters: unknown) => ["orders", filters] as const,
    detail: (id: number | string) => ["order", id] as const,
    lookupsPlacedBy: ["order-lookups", "placed-by"] as const,
    lookupsSellers: (type: unknown) =>
      ["order-lookups", "sellers", type] as const,
  },

  organizations: {
    all: ["organizations"] as const,
    list: (filters: unknown) => ["organizations", filters] as const,
    detail: (id: number | string) => ["organization", id] as const,
    governorateLookups: ["organization-lookups", "governorates"] as const,
  },

  products: {
    all: ["products"] as const,
    list: (page: number, perPage: number, search = "") =>
      ["products", page, perPage, search] as const,
    detail: (id: number | string) => ["product", id] as const,
    lookups: ["product-lookups"] as const,
  },

  roles: {
    all: ["roles"] as const,
    list: (page: number, perPage: number) => ["roles", page, perPage] as const,
    detail: (id: number | string) => ["role", id] as const,
  },

  sliders: {
    all: ["sliders"] as const,
    list: (page: number, perPage: number, filters: unknown) =>
      ["sliders", page, perPage, filters] as const,
    detail: (id: number | string) => ["slider", id] as const,
  },

  staff: {
    all: ["staff"] as const,
    detail: (id: number | string) => ["staff", id] as const,
  },
};
