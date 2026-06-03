package com.example.inventory_service.Controller;

import com.example.inventory_service.DTO.InventoryRequest;
import com.example.inventory_service.Entity.Inventory;
import com.example.inventory_service.Service.InventoryService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inventory")

public class InventoryController {

    private final InventoryService service;

    public InventoryController(InventoryService service) {
        this.service = service;
    }

    @PostMapping
    public Inventory createInventory(
            @Valid @RequestBody InventoryRequest request) {

        return service.createInventory(request);
    }

    @GetMapping
    public List<Inventory> getAllInventory() {
        return service.getAllInventory();
    }

    @GetMapping("/product/{productId}")
    public Inventory getByProductId(@PathVariable Long productId) {
        return service.getByProductId(productId);
    }

    @PutMapping("/{productId}/increase")
    public Inventory increaseStock(
            @PathVariable Long productId,
            @RequestParam Integer quantity
    ) {
        return service.increaseStock(productId, quantity);
    }

    @PutMapping("/{productId}/decrease")
    public Inventory decreaseStock(
            @PathVariable Long productId,
            @RequestParam Integer quantity
    ) {
        return service.decreaseStock(productId, quantity);
    }

    @DeleteMapping("/{id}")
    public String deleteInventory(@PathVariable Long id) {
        return service.deleteInventory(id);
    }
    @PutMapping("/{productId}")
    public Inventory updateInventory(
            @PathVariable Long productId,
            @RequestBody InventoryRequest request) {

        return service.updateInventory(productId, request);
    }

}
