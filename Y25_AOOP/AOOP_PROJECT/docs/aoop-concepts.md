# Advanced Object-Oriented Programming (AOOP) Concepts in SmartPay

This document serves as an exhaustive reference and viva preparation guide detailing how core Object-Oriented Programming principles are practically designed and implemented across the **SmartPay** digital wallet platform.

---

## 1. Encapsulation

**Definition:** Bundling data (state) and methods (behavior) within a single unit and restricting direct access to object internals through private fields and public accessors/mutators with invariant validation.

### Implementation in SmartPay:
- **`Wallet.java` (`com.paysmart.entity.Wallet`)**:
  - The `balance` and `walletNumber` fields are declared `private`.
  - Balance mutations cannot be made directly from external controllers or services. Instead, internal business methods `credit(BigDecimal amount)` and `debit(BigDecimal amount)` enforce strict validation:
    ```java
    public synchronized void debit(BigDecimal amount) {
        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Debit amount must be strictly greater than zero");
        }
        if (!hasSufficientBalance(amount)) {
            throw new InsufficientBalanceException(
                "Insufficient wallet balance. Available: ₹" + this.balance + ", Required: ₹" + amount
            );
        }
        this.balance = this.balance.subtract(amount);
    }
    ```
  - Direct state manipulation is prevented, ensuring the integrity of financial ledgers.

---

## 2. Inheritance

**Definition:** Mechanism by which a new class is derived from an existing class, inheriting common attributes, behaviors, and lifecycle hooks while eliminating code redundancy.

### Implementation in SmartPay:
- **`BaseEntity.java` (`com.paysmart.entity.BaseEntity`)**:
  - Abstract base class with `@MappedSuperclass` defining `id`, `createdAt`, and `updatedAt`.
  - Inherited by `User`, `Wallet`, and `Transaction`:
    ```java
    public abstract class BaseEntity {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;
        
        @Column(name = "created_at", nullable = false, updatable = false)
        private LocalDateTime createdAt;
        ...
    }
    
    @Entity
    public class User extends BaseEntity { ... }
    
    @Entity
    public class Wallet extends BaseEntity { ... }
    
    @Entity
    public class Transaction extends BaseEntity { ... }
    ```
- **Custom Exception Hierarchy**:
  - `PaySmartException` extends `RuntimeException`.
  - Subclasses: `InsufficientBalanceException`, `ResourceNotFoundException`, `BadRequestException`, `UnauthorizedException`.

---

## 3. Polymorphism & Strategy Pattern

**Definition:** The ability for different objects to respond to the same interface or method call in specialized ways (runtime method dispatch).

### Implementation in SmartPay:
- **`TransactionProcessor<T>` (`com.paysmart.service.TransactionProcessor`)**:
  - Defines the strategy interface for processing distinct types of transactions:
    ```java
    public interface TransactionProcessor<T> {
        TransactionType getSupportedType();
        Transaction execute(String initiatorEmail, T request);
    }
    ```
  - **`TopUpProcessor` (`com.paysmart.service.impl.TopUpProcessor`)**: Implements `TransactionProcessor<TopUpRequest>` with single-party wallet credit logic.
  - **`TransferProcessor` (`com.paysmart.service.impl.TransferProcessor`)**: Implements `TransactionProcessor<TransferRequest>` with dual-party atomic debit-credit logic.
  - Runtime polymorphic dispatch allows seamless extension for future transaction types (e.g., `BillPaymentProcessor`, `MerchantPaymentProcessor`) without modifying existing transfer code (Open-Closed Principle).

---

## 4. Abstraction

**Definition:** Hiding low-level implementation details and exposing only the essential interface to the consumer.

### Implementation in SmartPay:
- Controllers depend entirely on abstract service interfaces (`UserService`, `WalletService`, `TransactionService`) rather than concrete implementation classes.
- Spring Data JPA repositories (`UserRepository`, `WalletRepository`, `TransactionRepository`) abstract away complex SQL queries, connection pools, and dialect-specific statements behind declarative interfaces.

---

## 5. Interfaces

**Definition:** Pure contracts defining sets of method signatures that implementing classes must satisfy.

### Key Interfaces in SmartPay:
1. `UserService`: Manages registration, profiles, password changes, and recipient lookup contracts.
2. `WalletService`: Enforces queries and creation contracts for digital wallets.
3. `TransactionService`: Coordinates atomic balance mutations and dashboard analytics aggregations.
4. `TransactionProcessor<T>`: Strategy contract for transaction handling.

---

## 6. Constructor Overloading & Parameterized Constructors

**Definition:** Providing multiple constructors in a class with different parameter signatures to facilitate initialization under varying contexts.

### Implementation in SmartPay:
- **`BaseEntity`**: Parameterless constructor for JPA reflection + parameterized constructor.
- **`User`**: Default constructor for Jackson/JPA deserialization + overloaded constructor for registration.
- **`Wallet`**: `Wallet(User user, String walletNumber, BigDecimal initialBalance)`.
- **`ApiResponse<T>`**: Overloaded static factory constructors (`success(data)`, `success(data, message)`, `error(message, code)`).

---

## 7. Centralized Exception Handling

**Definition:** Capturing application anomalies gracefully and mapping domain exceptions to structured, user-friendly HTTP error contracts.

### Implementation in SmartPay:
- Centralized handler `GlobalExceptionHandler` with `@RestControllerAdvice`.
- Annotations: `@ExceptionHandler(InsufficientBalanceException.class)`, `@ExceptionHandler(ResourceNotFoundException.class)`.
- Automatic rollback of database operations: `@Transactional(rollbackFor = Exception.class)`.

---

## 8. Java Collections & Streams API

**Definition:** Utilizing data structures (`List`, `Set`, `Map`) and functional transformations for high-performance in-memory processing.

### Implementation in SmartPay:
- **`TransactionServiceImpl.java`**:
  - Streams API for filtering, mapping, and limiting recent transactions:
    ```java
    List<TransactionResponse> recent = allTransactions.stream()
        .limit(5)
        .map(tx -> mapToTransactionResponse(tx, wallet))
        .collect(Collectors.toList());
    ```
  - LinkedHashMap aggregation for past 6-month cashflow forecasting and trend grouping.

---

## 9. Method Overriding (`@Override`)

**Definition:** A subclass providing a specific implementation of a method already defined in its superclass or implemented interface.

### Implementation in SmartPay:
- `@Override` applied to:
  - `equals(Object o)` and `hashCode()` in `User`, `Wallet`, and `Transaction` to guarantee object identity by unique IDs and numbers.
  - `toString()` across entities for structured logging.
  - All methods implemented from `UserService`, `WalletService`, and `TransactionProcessor`.

---

## 10. Composition (HAS-A Relationship)

**Definition:** Designing classes that hold references to other classes rather than relying strictly on inheritance, enabling modularity and loose coupling.

### Implementation in SmartPay:
- **Entity Composition:**
  - `Wallet` has a `User` (`@OneToOne`).
  - `Transaction` has a `senderWallet` and `receiverWallet` (`@ManyToOne`).
- **Service Composition:**
  - `TransactionServiceImpl` composes `WalletService`, `TransactionRepository`, `TopUpProcessor`, and `TransferProcessor` via constructor dependency injection.
