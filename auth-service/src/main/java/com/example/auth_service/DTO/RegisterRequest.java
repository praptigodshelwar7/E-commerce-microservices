package com.example.auth_service.DTO;

import lombok.Data;

@Data
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
}

//role is not allowed to assign as anyone can call as "Admin" and get access of the Admin side.