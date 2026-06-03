package com.example.auth_service.Repository;

import com.example.auth_service.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AdminRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}