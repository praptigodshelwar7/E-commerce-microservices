package com.example.inventory_service.Service;

import com.example.inventory_service.DTO.InventoryRequest;
import com.example.inventory_service.Entity.Inventory;
import com.example.inventory_service.Repository.InventoryRepo;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class InventoryService {

    private final InventoryRepo repo;

    public InventoryService(InventoryRepo repo) {
        this.repo = repo;
    }

    public Inventory createInventory(InventoryRequest request) {
        Inventory inventory = Inventory.builder()
                .productId(request.getProductId())
                .productName(request.getProductName())
                .stock(request.getStock())
                .lowStockThreshold(request.getLowStockThreshold())
                .updatedAt(LocalDateTime.now())
                .build();

        return repo.save(inventory);
    }

    public List<Inventory> getAllInventory() {
        return repo.findAll();
    }

    public Inventory getByProductId(Long productId) {
        return repo.findByProductId(productId)
                .orElseThrow(() -> new RuntimeException("Inventory not found for product ID: " + productId));
    }

    public Inventory increaseStock(Long productId, Integer quantity) {
        Inventory inventory = getByProductId(productId);
        inventory.setStock(inventory.getStock() + quantity);
        inventory.setUpdatedAt(LocalDateTime.now());
        return repo.save(inventory);
    }

    public Inventory decreaseStock(Long productId, Integer quantity) {
        Inventory inventory = getByProductId(productId);

        if (inventory.getStock() < quantity) {
            throw new RuntimeException("Not enough stock available");
        }

        inventory.setStock(inventory.getStock() - quantity);
        inventory.setUpdatedAt(LocalDateTime.now());
        return repo.save(inventory);
    }

    public String deleteInventory(Long id) {
        repo.deleteById(id);
        return "Inventory deleted successfully";
    }

    public Inventory updateInventory(
            Long productId,
            InventoryRequest request) {

        Inventory inventory = repo.findByProductId(productId)
                .orElseThrow(() ->
                        new RuntimeException("Inventory not found"));

        inventory.setProductName(request.getProductName());
        inventory.setStock(request.getStock());
        inventory.setLowStockThreshold(
                request.getLowStockThreshold());

        return repo.save(inventory);
    }
}