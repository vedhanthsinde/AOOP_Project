# SmartPay – Digital Wallet & Financial Transaction Platform

[![Java 21](https://img.shields.io/badge/Java-21%20LTS-orange.svg)](https://www.oracle.com/java/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.3.5-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18.3-blue.svg)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-38B2AC.svg)](https://tailwindcss.com/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0%2B-00758F.svg)](https://www.mysql.com/)

SmartPay is a digital wallet and financial ledger web platform developed for the **Advanced Object-Oriented Programming (AOOP)** college curriculum. Inspired by modern fintech applications such as Revolut, Stripe, and Google Pay, SmartPay combines clean OOP engineering principles with an intuitive, responsive user experience.

---

## 🌟 Key Features

1. **Modern Fintech Dashboard**
   - Live wallet balance card with instant **Fund Account** modal top-up.
   - Smooth multi-wave spline analytics chart with interactive timeframe selectors (`1d`, `1w`, `1m`, `3m`, `1y`, `All`).
   - Quick Transfer widget supporting card numbers and registered email lookups.
   - Wallet Summary with Outcome & Income circular pills and colorful trend cards (*This Week*, *This Month*).
   - Recent transactions feed with category subtitles and relative timestamps.

2. **Split-Screen Registration & Login**
   - Two-column split layout with left dashboard visual previews.
   - Password strength meter and visibility toggles.
   - **One-click demo sign-in buttons** for Alice Smith and Bob Jones for instant grading/testing.

3. **High-Density Transaction Ledger**
   - Search by reference code, recipient name, or memo.
   - Filter by status (`Success`, `Pending`, `Failed`) and transaction type.
   - Sort by date or amount.
   - **One-Click CSV Export** generating downloadable spreadsheet files.
   - Printable receipt modal with custom printer-friendly formatting.

4. **Virtual & Physical Cards Management**
   - Interactive 3D flip card revealing CVV and card numbers.
   - One-click freeze / unfreeze card toggle.
   - Monthly spend limit adjuster slider.

5. **AI Financial Assistant Pill**
   - Floating assistant widget providing instant answers to queries regarding available balance, cashflow velocity, and security.

6. **Indian Rupee (₹ INR) & Theme Support**
   - Pure Indian Rupee (`₹` / `INR`) formatting across all modules with `en-IN` numbering.
   - Complete Light Mode and Dark Mode support with persistence.

---

## 🏗️ Architecture & AOOP Principles

The backend demonstrates 10 foundational AOOP concepts:
1. **Encapsulation:** Invariant checking inside domain entities (`Wallet.credit()`, `Wallet.debit()`).
2. **Inheritance:** Common lifecycle attributes in `BaseEntity`.
3. **Polymorphism & Strategy Pattern:** Generic `TransactionProcessor<T>` with `TopUpProcessor` and `TransferProcessor`.
4. **Abstraction:** High-level service contracts isolating controllers from low-level queries.
5. **Interfaces:** Explicit contracts (`UserService`, `WalletService`, `TransactionService`).
6. **Constructors:** Parameterized and overloaded constructors for domain entities and DTOs.
7. **Exception Handling:** Centralized `@RestControllerAdvice` mapping custom exceptions to uniform HTTP error structures.
8. **Collections & Streams:** Stream transformations, aggregations, and grouping.
9. **Method Overriding:** `@Override` on `equals()`, `hashCode()`, `toString()`, and service implementations.
10. **Composition:** Wallets composed within Users, Transactions composed with sender/receiver Wallets.

*See [`docs/aoop-concepts.md`](docs/aoop-concepts.md) and [`docs/viva-guide.md`](docs/viva-guide.md) for full viva explanations.*

---

## 🚀 Getting Started on macOS Apple Silicon

### Prerequisites
- Java 21 or higher (OpenJDK / Oracle JDK)
- Apache Maven 3.9+
- Node.js 18+ and npm
- MySQL 8.0+

### 1. Database Setup
Ensure MySQL is running on port 3307 (or 3306) and execute the schema:
```bash
mysql -u paysmart -ppaysmart123 -h 127.0.0.1 -P 3307 paysmart_db < database/schema.sql
```

### 2. Start Spring Boot Backend
```bash
cd backend
export JAVA_HOME="/opt/homebrew/opt/openjdk"
export PATH="$JAVA_HOME/bin:/opt/homebrew/bin:$PATH"
mvn spring-boot:run
```
*Backend runs at `http://localhost:8080/api`*

### 3. Start React Frontend
```bash
cd frontend
npm install
npm run dev
```
*Frontend runs at `http://localhost:5173`*

---

## 🔑 Demo Test Accounts

The database seeder automatically initializes two ready-to-test demo accounts:

| User | Email | Password | Initial Balance |
|---|---|---|---|
| **Alice Smith** (Primary) | `alice@paysmart.com` | `Alice@123` | ₹10,800.00 / $10,800 |
| **Bob Jones** (Recipient) | `bob@paysmart.com` | `Bob@123` | ₹4,200.00 / $4,200 |

*You can also register brand new accounts anytime using the registration form!*

---

## 🧪 Testing Workflows

To run the automated backend test suite:
```bash
cd backend
mvn test
```
*All 13 unit and integration tests verify registration, balance inquiries, deposit credits, atomic debit/credit transfers, and overdraft protection.*

---

## 📄 License & Academic Note
Developed strictly for academic demonstration in college Advanced Object-Oriented Programming (AOOP). Uses simulated money exclusively; no real banking or payment networks are involved.
