package com.github.ystromm;

import java.util.ArrayList;
import java.util.List;

import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.jboss.resteasy.reactive.RestQuery;
import com.github.ystromm.UserResponse;
import com.github.ystromm.UsersPageRequest;
import com.github.ystromm.UsersPageResponse;
import java.util.UUID;
import net.datafaker.Faker;
import java.util.Locale;



@Path("/digg/user")
public class UserResource {
    static final Faker faker = new Faker(new Locale("sv", "SE"));

    static UserResponse fakeUser() {
        return new UserResponse(UUID.randomUUID().toString(), 
        faker.name().fullName(), 
        faker.internet().emailAddress(), 
        faker.phoneNumber().cellPhone(), 
        faker.address().fullAddress()
        );
    }

    static List<UserResponse> fakeUsers() {
        List<UserResponse> users = new ArrayList<>();
        for (int i = 0; i < 100; i++) {
            users.add(fakeUser());
        }
        return users;
    }

    private List<UserResponse> users = fakeUsers();

    @GET
    @Produces(MediaType.APPLICATION_JSON)    
    public UsersPageResponse listUsers(@RestQuery("limit") int limit,
    @RestQuery("offset") int offset) {
        // TODO: Validate limit and offset
        int start = Math.min(users.size(), offset);
        int end = Math.min(users.size(), start + limit);
        List<UserResponse> userResponses = this.users.subList(start, end);
        return new UsersPageResponse(userResponses, limit, offset, users.size());
    }

    @POST
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response createUser(UserRequest user) {
        String id = UUID.randomUUID().toString();
        UserResponse newUser = new UserResponse(id, user.name(), user.email(), user.telephone(), user.address());
        users.add(newUser);
        return Response.status(Response.Status.CREATED).entity(newUser).build();
    }
}
