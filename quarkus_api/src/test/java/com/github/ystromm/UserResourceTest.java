package com.github.ystromm;

import io.quarkus.test.junit.QuarkusTest;

import org.junit.jupiter.api.Test;

import static io.restassured.RestAssured.given;

import static org.hamcrest.CoreMatchers.is;

@QuarkusTest
class UserResourceTest {

    @Test
    void testUserListEndpoint() {
        given()
                .when().get("/digg/user")
                .then()
                .statusCode(200)
                .header("Content-Type", "application/json;charset=UTF-8")
                .body(is("{\"users\": []}"));
    }

    @Test
    void testUserCreateEndpoint() {
        given()
                .contentType("application/json")
                .body("{\"name\": \"Kajsa Anka\", \"address\": \"Vägen 13, 12345 Staden\", \"email\": \"kajsa.anka@example.com\", \"telephone\": \"070-1234567\"}")
                .when().post("/digg/user")
                .then()
                .statusCode(201)
                .header("Content-Type", "application/json;charset=UTF-8");
                // .body(is("{\"name\": \"Kajsa Anka\", \"address\": \"Vägen 13, 12345 Staden\", \"email\": \"kajsa.anka@example.com\", \"telephone\": \"070-1234567\"}"));
    }

    @Test
    void testUserCreateEndpointWithInvalidData() {
        given()
                .contentType("application/json")
                .body("{\"name\": \"Kajsa Anka\"}")
                .when().post("/digg/user")
                .then()
                .statusCode(400);
    }
}
