package com.example.inventory_service.Repository;

import com.example.inventory_service.Entity.Inventory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface InventoryRepo extends JpaRepository<Inventory, Long> {
    Optional<Inventory> findByProductId(Long productId);
}
