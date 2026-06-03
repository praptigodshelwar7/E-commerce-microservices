    package com.example.order_service.Service;


    import com.example.order_service.Client.InventoryClient;
    import com.example.order_service.DTO.OrderRequest;
    import com.example.order_service.Entity.Order;
    import com.example.order_service.Entity.OrderItem;
    import com.example.order_service.Entity.OrderStatus;
    import com.example.order_service.Repository.OrderRepo;
    import org.springframework.stereotype.Service;

    import java.time.LocalDateTime;
    import java.util.List;

    @Service
    public class OrderService {

        private final OrderRepo repo;
        private final InventoryClient inventoryClient;

        public OrderService(OrderRepo repo,InventoryClient inventoryClient) {
            this.repo = repo;
            this.inventoryClient = inventoryClient;
        }

        public Order createOrder(OrderRequest request) {
            System.out.println("===== ORDER REQUEST =====");
            System.out.println(request.getItems());
            Order order = new Order();

            order.setCustomerName(request.getCustomerName());
            order.setCustomerEmail(request.getCustomerEmail());
            order.setCustomerPhone(request.getCustomerPhone());
            order.setDeliveryAddress(request.getDeliveryAddress());

            order.setTotalAmount(request.getTotalAmount());

            order.setStatus(OrderStatus.PLACED);

            order.setOrderDate(LocalDateTime.now());

            List<OrderItem> items = request.getItems()
                    .stream()
                    .map(itemDto -> {

                        inventoryClient.decreaseStock(
                                itemDto.getProductId(),
                                itemDto.getQuantity()
                        );

                        OrderItem item = new OrderItem();

                        item.setProductId(itemDto.getProductId());
                        item.setProductName(itemDto.getProductName());
                        item.setQuantity(itemDto.getQuantity());
                        item.setPrice(itemDto.getPrice());

                        item.setOrder(order);

                        return item;

                    })
                    .collect(java.util.stream.Collectors.toList());

            order.setItems(items);

            System.out.println("Items size = " + items.size());
            System.out.println("Order items size = " + order.getItems().size());

            return repo.save(order);
        }

        public List<Order> getAllOrders() {
            return repo.findAll();
        }

        public Order getOrder(Long id) {
            return repo.findById(id)
                    .orElseThrow(() -> new RuntimeException("Order not found"));
        }

        public Order updateStatus(Long id, OrderStatus status) {
            Order order = getOrder(id);
            order.setStatus(status);
            return repo.save(order);
        }

        public String deleteOrder(Long id) {
            repo.deleteById(id);
            return "Order deleted successfully";
        }
    }
