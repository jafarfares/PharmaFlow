import { describe, expect, it } from "vitest";

import { queryKeys } from "@/lib/query-keys";

describe("queryKeys", () => {
  it("makes list keys children of the matching `all` key", () => {
    // invalidateQueries({ queryKey: all }) must match every list/detail key.
    const all = queryKeys.categories.all;
    expect(queryKeys.categories.list(2, 10, "x").slice(0, all.length)).toEqual(
      all,
    );
    expect(queryKeys.categories.detail(5).slice(0, all.length)).toEqual(all);
  });

  it("includes pagination and search in list keys", () => {
    expect(queryKeys.products.list(1, 10, "a")).not.toEqual(
      queryKeys.products.list(1, 10, "b"),
    );
    expect(queryKeys.products.list(1, 10)).not.toEqual(
      queryKeys.products.list(2, 10),
    );
  });
});
