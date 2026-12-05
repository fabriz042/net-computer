package com.netcomp.back_main.orders.order.api.controller;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import com.netcomp.back_main.common.api.response.PageResponse;
import com.netcomp.back_main.orders.order.api.request.CreateOrderRequest;
import com.netcomp.back_main.orders.order.api.response.OrderResponse;
import com.netcomp.back_main.orders.order.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/orders")
public class AuthenticatedOrderController {

    private final OrderService orderService;

    public AuthenticatedOrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public ResponseEntity<OrderResponse> create(
            @AuthenticationPrincipal UUID userId,
            @Valid @RequestBody CreateOrderRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED).body(orderService.createOrder(userId, request));
    }

    @GetMapping
    public ResponseEntity<PageResponse<OrderResponse>> list(
            @AuthenticationPrincipal UUID userId,
            @RequestParam(required = false) Integer page,
            @RequestParam(name = "per_page", required = false) Integer perPage
    ) {
        return ResponseEntity.ok(orderService.getUserOrders(userId, page, perPage));
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<OrderResponse> retrieve(
            @AuthenticationPrincipal UUID userId,
            @PathVariable UUID orderId
    ) {
        return ResponseEntity.ok(orderService.getUserOrder(userId, orderId));
    }

    @PostMapping("/{orderId}/cancel")
    public ResponseEntity<OrderResponse> cancel(
            @AuthenticationPrincipal UUID userId,
            @PathVariable UUID orderId
    ) {
        return ResponseEntity.ok(orderService.cancelUserOrder(userId, orderId));
    }
}
