import buildApp from "../src/app";
import { FastifyInstance } from "fastify";
import { describe, it, before, after } from "node:test";
import assert from "assert";

describe("GET /digg/user HTTP", () => {
  let app: FastifyInstance;

  before(async () => {
    app = await buildApp({ logger: false });
  });

  after(async () => {
    await app.close();
  });

  it("GET /digg/user returns empty list", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/digg/user",
    });

    assert.strictEqual(response.statusCode, 200);
    assert.partialDeepStrictEqual(await response.json(), [])
  });

  it("GET /digg/user returns a user", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/digg/user",
    });

    assert.strictEqual(response.statusCode, 200);
    assert.partialDeepStrictEqual(await response.json(), [
      {
        id: "123",
        name: "Kajsa Anka",
        address: "Vägen 13, 12345 Staden",
        email: "kajsa.anka@example.com",
        telephone: "070-1234567",
      },
    ])
  });

});

describe("POST /digg/user HTTP", () => {
  let app: FastifyInstance;

  before(async () => {
    app = await buildApp({ logger: false });
  });

  it("POST /digg/user returns status 201", async () => { 
    const response = await app.inject({
      method: "POST",
      url: "/digg/user",
      body: {
        name: "Kajsa Anka",
        address: "Vägen 13, 12345 Staden",
        email: "kajsa.anka@example.com",
        telephone: "070-1234567",
      },
    });

    assert.strictEqual(response.statusCode, 201);
    assert.partialDeepStrictEqual(await response.json(), {
      id: "123",
    });
  });

  it("POST /digg/user returns status 400", async () => { 
    const response = await app.inject({
      method: "POST",
      url: "/digg/user",
      body: {
        name: "Kajsa Anka",
      },
    });

    assert.strictEqual(response.statusCode, 400);
  });


  after(async () => {
    await app.close();
  });
});
