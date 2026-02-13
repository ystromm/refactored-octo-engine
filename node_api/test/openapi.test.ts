import buildApp from "../src/app";
import { FastifyInstance } from "fastify";
import { describe, it, before, after } from "node:test";
import assert from "assert";

describe("GET /health HTTP", () => {
  let app: FastifyInstance;

  before(async () => {
    app = await buildApp({ logger: false });
  });

  after(async () => {
    await app.close();
  });

  it("GET /docs/json returns status 200", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/docs/json",
    });

    assert.strictEqual(response.statusCode, 200);
    // assert.partialDeepStrictEqual(await response.json(), {
    //   openapi: "3.0.3",
    //   info: {
    //     title: "API",
    //     version: "1.0.0",
    //   },
    //   servers: [{ url: "http://localhost:8080" }],
    // });
  });
});
