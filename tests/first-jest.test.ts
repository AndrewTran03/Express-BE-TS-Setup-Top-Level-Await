import { describe, expect, it, jest } from "@jest/globals";

import { processEnvSchema } from "../src/env-validation.js";
import { getDefaultPerson } from "../src/services/person.service.js";
import { HTTP_STATUS_CODE, onErrorMsg, onSuccessMsg } from "../src/shared/api-response.js";

jest.setTimeout(1000);

describe("processEnvSchema", () => {
  it("validates a complete environment object", () => {
    const result = processEnvSchema.safeParse({
      BACKEND_PORT: "3000",
      FRONTEND_PORT: "5000"
    });

    expect(result.success).toBe(true);
  });

  it("rejects missing required environment variables", () => {
    const result = processEnvSchema.safeParse({});
    expect(result.success).toBe(false);
  });
});

describe("api-response helpers", () => {
  it("formats success and error payloads consistently", () => {
    expect(onSuccessMsg("Hello World")).toEqual({ response: "Hello World" });
    expect(onErrorMsg("Something went wrong")).toEqual({ error: "Something went wrong" });
    expect(HTTP_STATUS_CODE.OK).toBe(200);
  });
});

describe("person.service", () => {
  it("returns the default person", () => {
    expect(getDefaultPerson()).toEqual({ name: "John Doe", age: 30 });
  });
});
