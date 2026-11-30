# SmartPay – College Project Viva & Presentation Guide

## 1. Quick Project Abstract (30-Second Elevator Pitch)
> "SmartPay is a modern, full-stack digital wallet and financial ledger platform developed for our Advanced Object-Oriented Programming (AOOP) curriculum. It features an event-driven Java 21 / Spring Boot 3 backend with MySQL persistence and a sleek, responsive React 18 frontend styled after high-end fintech platforms like Stripe and Revolut. The platform demonstrates core AOOP principles including encapsulation, inheritance, polymorphism through strategy patterns, composition, and ACID-compliant transactional transfers."

---

## 2. Likely Viva Questions & Model Answers

### Q1: Why did you use `BigDecimal` instead of `double` or `float` for money balances?
**Answer:**
`float` and `double` are binary floating-point types defined by IEEE 754. They represent fractions in powers of 2 rather than 10, leading to binary rounding inaccuracies (for example, `0.1 + 0.2 != 0.3`). In financial software, tiny rounding discrepancies cause balance drift and audit failures. `BigDecimal` provides arbitrary-precision decimal arithmetic, exact precision, and explicit rounding modes, ensuring zero currency drift.

---

### Q2: How do you prevent double-spending and ensure database consistency during transfers?
**Answer:**
We employ three layers of protection:
1. **Database ACID Transactions (`@Transactional`):** The sender's debit and the receiver's credit are executed inside a single atomic database transaction. If any failure occurs, Hibernate and Spring roll back the entire transaction.
2. **Encapsulated Invariant Check:** Inside `Wallet.debit()`, we verify `hasSufficientBalance(amount)` before subtracting money.
3. **Database Constraints:** Foreign key integrity checks and unique constraints on `wallet_number` and `reference_number` prevent orphan states or duplicates.

---

### Q3: Where is Polymorphism used in this project?
**Answer:**
We implemented the Strategy Design Pattern using the `TransactionProcessor<T>` interface. Both `TopUpProcessor` and `TransferProcessor` implement this interface. When a financial action is dispatched, Spring injects the appropriate polymorphic processor at runtime based on the transaction type without tightly coupling the transaction coordinator to concrete payment mechanisms.

---

### Q4: How is session security handled without storing tokens in `localStorage`?
**Answer:**
Storing tokens in `localStorage` exposes users to Cross-Site Scripting (XSS) attacks. In SmartPay, when a user logs in, the Spring Boot server generates a cryptographically signed token and delivers it via an `HttpOnly`, `SameSite=Lax` cookie named `smartpay_session`. JavaScript running in the browser cannot read this cookie, shielding user sessions from malicious script injection.

---

### Q5: How is Composition favored over Inheritance in your architecture?
**Answer:**
Rather than creating deep inheritance hierarchies (e.g. `UserAccount -> WalletAccount -> PremiumWalletAccount`), we use composition. A `Wallet` **HAS-A** `User`, a `Transaction` **HAS-A** sender `Wallet` and receiver `Wallet`, and `TransactionServiceImpl` composes multiple independent repository and processor components injected via constructors. This keeps our design loosely coupled and easy to test with mock dependencies.

---

### Q6: Can a user transfer money to themselves?
**Answer:**
No. In `TransferProcessor.java`, before processing, we perform a validation:
```java
if (senderWallet.getId().equals(receiverWallet.getId())) {
    throw new BadRequestException("You cannot transfer money to your own wallet");
}
```
If an attempt is made, it is intercepted and rejected with an explicit error message.

---

## 3. Technology Summary Table for Presentation Slides
| Layer | Technology | Key Responsibility |
|---|---|---|
| **Frontend** | React 18 + Vite | Single Page Application, reactive state, component tree |
| **Styling** | Tailwind CSS | SaaS fintech design system, responsive layouts |
| **Icons & Charts**| Lucide Icons + Recharts | Smooth wave spline graphs, category donuts, UI iconography |
| **Backend** | Java 21 LTS + Spring Boot 3.3 | REST API controllers, business logic, security |
| **Security** | Spring Security + BCrypt | Cryptographic password hashing, HttpOnly session cookies |
| **ORM / Data**| Spring Data JPA / Hibernate | Entity mapping, ACID transactions, JPQL queries |
| **Database** | MySQL 8.0+ | Relational persistence, constraints, foreign keys |
