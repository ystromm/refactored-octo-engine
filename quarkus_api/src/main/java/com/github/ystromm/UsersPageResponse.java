package com.github.ystromm;
import java.util.List;
import com.github.ystromm.UserResponse;
public record UsersPageResponse(List<UserResponse> users, int limit, int offset, int total) {
}