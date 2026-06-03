package com.example.order_service.Client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;

@FeignClient(name = "inventory-service")
public interface InventoryClient {

    @PutMapping("/api/inventory/{productId}/decrease")
    void decreaseStock(
            @PathVariable Long productId,
            @RequestParam Integer quantity
    );
}
