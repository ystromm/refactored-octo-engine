package com.github.ystromm;

import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

@Path("/healthcheck")
public class HealthCheckResource {

    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public String healthcheck() {
        return "{\"hunky\": \"dory\"}";
    }
}
