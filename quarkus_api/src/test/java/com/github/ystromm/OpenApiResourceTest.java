package com.github.ystromm;

import io.quarkus.test.junit.QuarkusTest;
import org.junit.jupiter.api.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.CoreMatchers.is;
import static org.hamcrest.CoreMatchers.startsWith;
import static org.hamcrest.CoreMatchers.notNullValue;

@QuarkusTest
class OpenApiResourceTest {

    @Test
    void testOpenApiEndpoint() {
        given()
                .when().get("/q/openapi?format=json")
                .then()
                .statusCode(200)
                .header("Content-Type", "application/json;charset=UTF-8")
                .body("openapi", is("3.1.0"))
                .body("info", notNullValue())
                .body("paths.\"/healthcheck\"", notNullValue());
    }

}
