package com.github.ystromm;

import io.quarkus.test.junit.QuarkusTest;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Disabled;
import static io.restassured.RestAssured.given;

import static org.hamcrest.CoreMatchers.is;
import static org.hamcrest.CoreMatchers.not;
import static org.hamcrest.Matchers.empty;

@QuarkusTest
class UserResourceTest {

    @Test
    void testUserListEndpoint() {
        given()
                .queryParam("limit", "10")
                .queryParam("offset", "0")
                .when().get("/digg/user")
                .then()
                .statusCode(200)
                .header("Content-Type", "application/json;charset=UTF-8")
                .body("users", not(empty()))
                .body("limit", is(10))
                .body("offset", is(0))
                .body("total", is(101));
    }

    @Test
    void testUserListEndpointWithLargeOffset() {
        given()
                .queryParam("limit", "10")
                .queryParam("offset", "200")
                .when().get("/digg/user")
                .then()
                .statusCode(200)
                .header("Content-Type", "application/json;charset=UTF-8")
                .body("users", empty())
                .body("limit", is(10))
                .body("offset", is(200))
                .body("total", is(101));
    }

    // TODO: I offset
    @Disabled
    @Test
    void testUserListEndpointWithNegativeOffset() {
        given()
                .queryParam("limit", "10")
                .queryParam("offset", "-200")
                .when().get("/digg/user")
                .then()
                .statusCode(400);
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
    @Disabled
    void testUserCreateEndpointWithInvalidData() {
        given()
                .contentType("application/json")
                .body("{\"name\": \"Kajsa Anka\"}")
                .when().post("/digg/user")
                .then()
                .statusCode(400);
    }
}
