package com.example.order_service.DTO;

import jakarta.validation.constraints.*;
import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class OrderRequest {

    @NotBlank
    private String customerName;

    @Email
    @NotBlank
    private String customerEmail;

    private String customerPhone;

    private String deliveryAddress;

    @NotEmpty
    private List<OrderItemRequest> items;

    @NotNull
    @Positive
    private Double totalAmount;
}