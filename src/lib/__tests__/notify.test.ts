import { AxiosError, type AxiosResponse } from "axios";
import { describe, expect, it } from "vitest";

import { getApiErrorMessage } from "@/lib/notify";

function apiError(data: unknown) {
  return new AxiosError("Request failed", "ERR_BAD_REQUEST", undefined, undefined, {
    data,
    status: 422,
  } as AxiosResponse);
}

describe("getApiErrorMessage", () => {
  it("prefers the first validation error", () => {
    const error = apiError({
      message: "The given data was invalid.",
      errors: { title: ["Title is required."] },
    });
    expect(getApiErrorMessage(error, "fallback")).toBe("Title is required.");
  });

  it("falls back to the response message", () => {
    expect(getApiErrorMessage(apiError({ message: "Nope" }), "fallback")).toBe(
      "Nope",
    );
  });

  it("returns the fallback for non-axios errors", () => {
    expect(getApiErrorMessage(new Error("boom"), "fallback")).toBe("fallback");
  });
});
