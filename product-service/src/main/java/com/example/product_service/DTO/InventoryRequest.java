package com.example.product_service.DTO;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InventoryRequest {
    private Long productId;
    private String productName;
    private Integer stock;
    private Integer lowStockThreshold;
}