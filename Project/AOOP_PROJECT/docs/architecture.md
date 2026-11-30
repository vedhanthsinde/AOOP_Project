# SmartPay System Architecture & Data Model

## 1. High-Level Architecture Diagram

```mermaid
flowchart TD
    subgraph Client["Frontend Client (React 18 + Vite)"]
        UI["Tailwind CSS UI Components"]
        Ctx["Auth & Theme Context"]
        Svc["Axios API Client"]
    end

    subgraph Server["Spring Boot 3.3.5 Backend (Java 21)"]
        Security["Spring Security + JwtFilter\n(HttpOnly Cookie Auth)"]
        Ctrl["REST Controllers\n(Auth, Wallet, Transaction, User)"]
        Services["Service Layer & TransactionProcessors\n(Strategy Pattern & ACID)"]
        Repos["Spring Data JPA Repositories"]
    end

    subgraph Database["Relational Storage (MySQL 8+)"]
        UsersTable["users Table"]
        WalletsTable["wallets Table"]
        TxTable["transactions Table"]
    end

    UI --> Ctx
    Ctx --> Svc
    Svc -->|HTTP REST + Cookie /api/*| Security
    Security --> Ctrl
    Ctrl --> Services
    Services --> Repos
    Repos -->|HikariCP / JDBC| Database
```

---

## 2. Entity-Relationship (ER) Diagram

```mermaid
erDiagram
    USER ||--|| WALLET : "owns (1:1)"
    WALLET ||--o{ TRANSACTION : "as sender (0..N)"
    WALLET ||--o{ TRANSACTION : "as receiver (1..N)"

    USER {
        bigint id PK
        varchar full_name
        varchar email UK
        varchar phone
        varchar password_hash
        timestamp created_at
        timestamp updated_at
    }

    WALLET {
        bigint id PK
        bigint user_id FK,UK
        varchar wallet_number UK
        decimal balance "DECIMAL(15,2)"
        timestamp created_at
        timestamp updated_at
    }

    TRANSACTION {
        bigint id PK
        varchar reference_number UK
        bigint sender_wallet_id FK "nullable for Top-Up"
        bigint receiver_wallet_id FK
        decimal amount "DECIMAL(15,2)"
        varchar transaction_type "TOP_UP, TRANSFER"
        varchar status "SUCCESS, FAILED, PENDING"
        varchar description
        timestamp created_at
    }
```

---

## 3. Database Schema Summary
- **Financial Precision:** Every money field uses `DECIMAL(15, 2)` to eliminate floating-point representation drift.
- **Referential Integrity:** Foreign keys enforce strict referential links between users, wallets, and transactions.
- **Indexing:** High-cardinality search columns (`email`, `wallet_number`, `reference_number`, `created_at`) have dedicated B-Tree indexes for fast query resolution.
