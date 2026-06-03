package com.example.product_service.Controller;

import com.example.product_service.DTO.ProductRequest;
import com.example.product_service.Entity.Product;
import com.example.product_service.Service.ProductService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")

public class ProductController {

    private final ProductService service;


    public ProductController(ProductService service) {
        this.service = service;
    }


    @PostMapping
    public Product addProduct(@Valid @RequestBody ProductRequest request) {

        System.out.println("===== PRODUCT CONTROLLER HIT =====");
        System.out.println(request.getName());

        return service.addProduct(request);
    }
    @GetMapping
    public List<Product> getAllProducts() {
        return service.getAllProducts();
    }

    @GetMapping("/{id}")
    public Product getProduct(@PathVariable Long id) {
        return service.getProductById(id);
    }

    @DeleteMapping("/{id}")
    public String deleteProduct(@PathVariable Long id) {
        service.deleteProduct(id);
        return "Product deleted successfully";
    }
    @PutMapping("/{id}")
    public Product updateProduct(
            @PathVariable Long id,
            @Valid @RequestBody ProductRequest request
    ) {
        return service.updateProduct(id, request);
    }
    @GetMapping("/search")
    public List<Product> searchProducts(@RequestParam String name) {
        return service.searchByName(name);
    }

    @GetMapping("/category/{category}")
    public List<Product> getProductsByCategory(@PathVariable String category) {
        return service.getByCategory(category);
    }

}