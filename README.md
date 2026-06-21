# Cryptex 🪙

A full-stack cryptocurrency trading platform where users can sign up, log in, view live market prices, buy/sell crypto coins, and process payments — all in one place.

---

## 🖥️ Live Features

- **User Authentication** — Sign up, sign in with username/password or Google OAuth
- **Session Management** — Secure server-side sessions stored in MongoDB
- **Live Crypto Prices** — Real-time market data via [CoinGecko API](https://www.coingecko.com/en/api) (Bitcoin, Ethereum, Solana, Cardano, Dogecoin, Avalanche, Tether)
- **Coin Detail Popup** — Interactive price chart with 7d/30d history, market cap, volume, supply
- **Wallet System** — Buy & sell coins, track portfolio balance (persisted via localStorage)
- **Payment Gateway** — Billing form with card validation and downloadable PDF receipt (jsPDF)
- **Responsive Design** — Works on desktop and mobile

---

## 🗂️ Project Structure

```
Cryptex/
├── .gitignore
├── README.md
└── login/
    ├── server.js           # Express backend — auth routes, session, Google OAuth
    ├── package.json
    ├── package-lock.json
    └── public/
        ├── index.html      # Login / Sign-up page
        ├── app.js          # Frontend auth logic
        ├── style.css       # Login page styles
        ├── icon.png
        ├── img/
        │   ├── log.svg
        │   └── register.svg
        └── Main/
            ├── index_main.html         # Main dashboard (protected route)
            ├── assets/
            │   ├── css/style.css
            │   ├── js/script.js        # Market data, wallet, chart logic
            │   └── images/
            └── Payment/
                ├── index.html          # Payment form
                ├── payment.js          # Validation, PDF receipt, localStorage flag
                └── payment.css
```

---

## ⚙️ Prerequisites

Make sure the following are installed on your system:

| Tool | Version | Install |
|------|---------|---------|
| [Node.js](https://nodejs.org/) | v18+ | `brew install node` |
| [MongoDB](https://www.mongodb.com/try/download/community) | v6+ | `brew install mongodb-community` |
| npm | comes with Node | — |

---

## 🚀 Running the Project Locally

### 1. Clone the repository

```bash
git clone https://github.com/Shashank-S-Shetty-coder-PES-University/Cryptex.git
cd Cryptex
```

### 2. Install dependencies

```bash
cd login
npm install
```

### 3. Start MongoDB

```bash
# macOS (Homebrew)
brew services start mongodb-community

# Or run it manually
mongod --dbpath /usr/local/var/mongodb
```

### 4. (Optional) Set environment variables

Create a `.env` file inside the `login/` folder for production settings:

```env
SESSION_SECRET=your-strong-secret-here
GOOGLE_CLIENT_ID=your-google-oauth-client-id
PORT=3000
```

> Without a `.env` file the server uses safe development defaults automatically.

### 5. Start the server

```bash
# From inside the login/ folder
node server.js
```

You should see:

```
MongoDB connected
Server is running on http://localhost:3000
```

### 6. Open in browser

```
http://localhost:3000
```

---

## 🔐 Authentication Flow

```
User visits /          →  Login/Sign-up page
Sign up                →  POST /signup  →  User saved to MongoDB (bcrypt hashed password)
Sign in                →  POST /signin  →  Session created, redirect to /main
Visit /main            →  Server checks session → serves dashboard or redirects to /
Google Sign-in         →  POST /auth/google → token verified → session created
```

---

## 💳 Payment Flow

```
User clicks Buy        →  Checks wallet balance
Sufficient balance     →  Pending coin stored in localStorage, payment page opens
User fills form        →  Card number, CVV, billing address validated
Checkout confirmed     →  paymentComplete flag set in localStorage, PDF receipt generated
User returns to main   →  Wallet updated, balance deducted, coin added
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | bcryptjs, express-session, connect-mongo, Google OAuth 2.0 |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Charts | Chart.js |
| PDF | jsPDF |
| Icons | Font Awesome, Boxicons, Ionicons |
| Crypto Data | CoinGecko API |

---

## 📡 API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/` | Serve login page |
| `POST` | `/signup` | Register a new user |
| `POST` | `/signin` | Authenticate user, create session |
| `GET` | `/main` | Protected dashboard (requires session) |
| `GET` | `/session-check` | Check if user is logged in |
| `POST` | `/auth/google` | Google OAuth token verification |

---

## 🌐 External APIs Used

- **CoinGecko** — `https://api.coingecko.com/api/v3/` (free tier, no API key required)
  - `/coins/markets` — live prices and market caps
  - `/coins/{id}` — detailed coin info
  - `/coins/{id}/market_chart` — historical price data

---

## 📦 Dependencies

```json
{
  "bcryptjs": "^2.4.3",
  "body-parser": "^1.20.3",
  "connect-mongo": "^5.1.0",
  "express": "^4.21.1",
  "express-session": "^1.18.1",
  "google-auth-library": "^9.15.0",
  "jsonwebtoken": "^9.0.2",
  "mongoose": "^8.8.0"
}
```

---

## 👥 Team

**Team Web Wizards** — PES University

---

## 📄 License

This project is for educational purposes.
