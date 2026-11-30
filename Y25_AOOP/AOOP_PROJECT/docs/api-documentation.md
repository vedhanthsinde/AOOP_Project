# SmartPay REST API Documentation

Base URL: `http://localhost:8080/api`

---

## 1. Authentication Endpoints (`/api/auth`)

### 1.1 Register New Account
- **Method:** `POST`
- **Path:** `/api/auth/register`
- **Request Body:**
  ```json
  {
    "fullName": "Alice Smith",
    "email": "alice@paysmart.com",
    "phone": "+91 98765 43210",
    "password": "Password@123",
    "confirmPassword": "Password@123"
  }
  ```
- **Response:** `201 Created` with User object and `Set-Cookie: smartpay_session=...`

### 1.2 Login
- **Method:** `POST`
- **Path:** `/api/auth/login`
- **Request Body:**
  ```json
  {
    "email": "alice@paysmart.com",
    "password": "Password@123",
    "rememberMe": true
  }
  ```
- **Response:** `200 OK` with user details and session cookie.

### 1.3 Logout
- **Method:** `POST`
- **Path:** `/api/auth/logout`
- **Response:** `200 OK` (clears session cookie).

### 1.4 Get Current Session User
- **Method:** `GET`
- **Path:** `/api/auth/me`
- **Response:** `200 OK` with profile information of authenticated user.

---

## 2. Wallet Endpoints (`/api/wallet`)

### 2.1 Inquire Available Balance & Details
- **Method:** `GET`
- **Path:** `/api/wallet`
- **Response:** `200 OK`
  ```json
  {
    "success": true,
    "data": {
      "id": 1,
      "walletNumber": "PS-1001-2002",
      "balance": 24450.00,
      "userFullName": "Alice Smith",
      "userEmail": "alice@paysmart.com"
    }
  }
  ```

---

## 3. Transaction Endpoints (`/api/transactions`)

### 3.1 Fund Account (Simulated Top-Up)
- **Method:** `POST`
- **Path:** `/api/transactions/top-up`
- **Request Body:**
  ```json
  {
    "amount": 5000.00,
    "paymentMethod": "Simulated Fast UPI"
  }
  ```
- **Response:** `201 Created` with new transaction record.

### 3.2 Peer-to-Peer Money Transfer
- **Method:** `POST`
- **Path:** `/api/transactions/transfer`
- **Request Body:**
  ```json
  {
    "recipientIdentifier": "bob@paysmart.com",
    "amount": 1000.00,
    "note": "Dinner bill split"
  }
  ```
- **Response:** `201 Created` with reference number and updated debit/credit metadata.

### 3.3 Transaction History
- **Method:** `GET`
- **Path:** `/api/transactions`
- **Response:** `200 OK` with array of transaction items.

### 3.4 Dashboard Analytics
- **Method:** `GET`
- **Path:** `/api/transactions/dashboard-analytics`
- **Response:** `200 OK` with balance, totalReceived, totalSent, monthlyTrends, and recentTransactions.

---

## 4. User Endpoints (`/api/users`)

### 4.1 Recipient Lookup
- **Method:** `GET`
- **Path:** `/api/users/recipient-lookup?identifier=bob@paysmart.com`
- **Response:** `200 OK` with verification details (name, email, wallet number).

### 4.2 Update Profile
- **Method:** `PUT`
- **Path:** `/api/users/profile`
- **Request Body:**
  ```json
  {
    "fullName": "Alice J. Smith",
    "phone": "+91 98765 00000"
  }
  ```

### 4.3 Change Password
- **Method:** `POST`
- **Path:** `/api/users/change-password`
- **Request Body:**
  ```json
  {
    "currentPassword": "OldPassword@123",
    "newPassword": "NewPassword@123",
    "confirmNewPassword": "NewPassword@123"
  }
  ```
