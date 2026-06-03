package com.example.product_service.Service;
import com.example.product_service.DTO.InventoryRequest;
import org.springframework.web.reactive.function.client.WebClient;

import com.example.product_service.DTO.ProductRequest;
import com.example.product_service.Entity.Product;
import com.example.product_service.Repository.ProductRepo;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepo repo;
    private final WebClient.Builder webClientBuilder;

    public ProductService(ProductRepo repo, WebClient.Builder webClientBuilder) {
        this.repo = repo;
        this.webClientBuilder = webClientBuilder;
    }

    public Product addProduct(ProductRequest request) {

        Product product = Product.builder()
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .stock(request.getStock())
                .category(request.getCategory())
                .imageUrl(request.getImageUrl())
                .build();

        Product savedProduct = repo.save(product);

        System.out.println("================================");
        System.out.println("PRODUCT SAVED");
        System.out.println("ID: " + savedProduct.getId());
        System.out.println("Name: " + savedProduct.getName());
        System.out.println("Stock: " + savedProduct.getStock());
        System.out.println("================================");

        InventoryRequest inventoryRequest = InventoryRequest.builder()
                .productId(savedProduct.getId())
                .productName(savedProduct.getName())
                .stock(savedProduct.getStock())
                .lowStockThreshold(10)
                .build();

        try {

            System.out.println("Calling Inventory Service...");

            webClientBuilder.build()
                    .post()
                    .uri("http://INVENTORY-SERVICE/api/inventory")
                    .bodyValue(inventoryRequest)
                    .retrieve()
                    .bodyToMono(Void.class)
                    .block();

            System.out.println("Inventory created successfully");

        } catch (Exception e) {

            System.out.println("Inventory creation FAILED");
            e.printStackTrace();

        }

        return savedProduct;
    }
    public Product updateProduct(Long id, ProductRequest request) {

        Product product = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setStock(request.getStock());
        product.setCategory(request.getCategory());
        product.setImageUrl(request.getImageUrl());

        Product updatedProduct = repo.save(product);

        InventoryRequest inventoryRequest = InventoryRequest.builder()
                .productId(updatedProduct.getId())
                .productName(updatedProduct.getName())
                .stock(updatedProduct.getStock())
                .lowStockThreshold(10)
                .build();

        try {
            webClientBuilder.build()
                    .put()
                    .uri("http://INVENTORY-SERVICE/api/inventory/" +
                            updatedProduct.getId())
                    .bodyValue(inventoryRequest)
                    .retrieve()
                    .bodyToMono(Void.class)
                    .block();

            System.out.println("Inventory updated successfully");

        } catch (Exception e) {
            System.out.println("Inventory update failed");
            e.printStackTrace();
        }

        return updatedProduct;
    }
    public List<Product> getAllProducts() {
        return repo.findAll();
    }

    public Product getProductById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
    }

    public void deleteProduct(Long id) {

        webClientBuilder.build()
                .delete()
                .uri("http://INVENTORY-SERVICE/api/inventory/" + id)
                .retrieve()
                .bodyToMono(Void.class)
                .block();

        repo.deleteById(id);
    }
    public List<Product> searchByName(String name) {
        return repo.findByNameContainingIgnoreCase(name);
    }

    public List<Product> getByCategory(String category) {
        return repo.findByCategoryIgnoreCase(category);
    }
}
