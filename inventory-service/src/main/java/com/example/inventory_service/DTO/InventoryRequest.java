package com.example.inventory_service.DTO;

import jakarta.validation.constraints.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class InventoryRequest {

    @NotNull
    private Long productId;

    @NotBlank
    private String productName;

    @NotNull
    @Min(0)
    private Integer stock;

    @NotNull
    @Min(1)
    private Integer lowStockThreshold;
}