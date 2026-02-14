export class AppError extends Error {
  constructor(message, status, code, details) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export class ValidationError extends AppError {
  constructor(message = "Validation error", details) {
    super(message, 400, "VALIDATION_ERROR", details);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized") {
    super(message, 401, "UNAUTHORIZED");
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "Forbidden") {
    super(message, 403, "FORBIDDEN");
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Not found") {
    super(message, 404, "NOT_FOUND");
  }
}

export class ConflictError extends AppError {
  constructor(message = "Conflict") {
    super(message, 409, "CONFLICT");
  }
}

export class ProductNotFoundError extends NotFoundError {
  constructor(message = "Product not found") {
    super(message, "PRODUCT_NOT_FOUND");
  }
}

export class PageNotFoundError extends NotFoundError {
  constructor(message = "Page not found") {
    super(message, "PAGE_NOT_FOUND");
  }
}

export class PostNotFoundError extends NotFoundError {
  constructor(message = "Post not found") {
    super(message, "POST_NOT_FOUND");
  }
}

export class CategoryNotFoundError extends NotFoundError {
  constructor(message = "Category not found") {
    super(message, "CATEGORY_NOT_FOUND");
  }
}

export class CartItemNotFoundError extends NotFoundError {
  constructor(message = "Cart item not found") {
    super(message, "CART_ITEM_NOT_FOUND");
  }
}

export class OrderItemNotFoundError extends NotFoundError {
  constructor(message = "Order item not found") {
    super(message, "ORDER_ITEM_NOT_FOUND");
  }
}

export class OrderNotFoundError extends NotFoundError {
  constructor(message = "Order not found") {
    super(message, "ORDER_NOT_FOUND");
  }
}

export class EmptyCartError extends AppError {
  constructor(message = "Cart is empty") {
    super(message, 400, "EMPTY_CART");
  }
}

export class InsufficientStockError extends AppError {
  constructor(message = "Insufficient stock") {
    super(message, 409, "INSUFFICIENT_STOCK");
  }
}

export class PaymentFailedError extends AppError {
  constructor(message = "Payment failed") {
    super(message, 402, "PAYMENT_FAILED");
  }
}
