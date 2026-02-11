import fastify from "fastify";
import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";

const defaultOptions = {
  logger: true,
  ignoreTrailingSlash: true,
};

export default async function buildApp(
  options: Partial<typeof defaultOptions> = {}
) {
  const server = fastify({ ...options });
  server.register(fastifySwagger, {
    exposeRoute: true,
    openapi: {
      info: { title: "API", version: "1.0.0" },
      servers: [{ url: "http://localhost:8080" }],
      components: {
        securitySchemes: {
          apiKey: { type: "apiKey", in: "header", name: "Authorization" },
        },
      },
    },
  });
  server.register(fastifySwaggerUi, {
    routePrefix: "/docs",
  });

  server.get(
    "/healthcheck",
    {
      schema: {
        response: {
          200: {
            description: "Everything is fine",
            type: "string",
            example: "OK",
          },
        },
      },
    },
    async (_request, _reply) => {
      return { hunky: "dory" };
    }
  );

  return server;
}
