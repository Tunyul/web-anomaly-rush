# Web Anomaly Rush

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-ISC-blue.svg)

**Web Anomaly Rush** is a secure game profile and web top-up platform designed to provide a seamless and safe experience for gamers. It features a robust backend, secure authentication, and a responsive frontend.

## 🚀 Features

- **User Authentication**: Secure login and registration with bcrypt hashing and JWT.
- **Top-up System**: Easy and secure mechanism for game currency top-ups.
- **Global Payments**: Airwallex-ready payment flow for browser-based top-up.
- **Dashboard**: User-friendly dashboard to manage profiles and view transaction history.
- **Localization**: Multi-language support (English & Indonesian).
- **Security**: Implemented with Helmet, route-specific auth rate limiting, compression, and input validation.

## 🛠 Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite for local development, with PostgreSQL/MySQL support via Sequelize ORM
- **Payments**: Airwallex Payments API
- **Security**: Helmet, bcrypt, jsonwebtoken, express-validator
- **Logging**: Winston, Morgan
- **Internationalization**: i18next

## 📂 Project Structure

```
web-anomaly-rush/
├── src/                # Source code
│   ├── config/         # Configuration files (DB, etc.)
│   ├── controllers/    # Request handlers
│   ├── middleware/     # Custom middleware (Auth, etc.)
│   ├── models/         # Sequelize models
│   ├── routes/         # API routes
│   ├── services/       # Business logic
│   └── server.js       # Entry point
├── public/             # Static files (HTML, CSS, JS)
├── scripts/            # Utility scripts
├── .env.example        # Environment variables example
├── package.json        # Dependencies and scripts
└── README.md           # Project documentation
```

## 🏁 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://git.rakhasa.com/android-mini-game/web-anomaly-rush.git
    cd web-anomaly-rush
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Environment Setup**
    Copy the example environment file and configure it:
    ```bash
    cp .env.example .env
    ```
    Update `.env` with your specific configuration.
    For live web top-up, configure Airwallex credentials and webhook secret.
    For production, set secure JWT secrets, a database server config or `DATABASE_URL`, and `CORS_ORIGINS`.

4.  **Run the application**
    - Development mode:
      ```bash
      npm run dev
      ```
    - Production mode:
      ```bash
      npm start
      ```

5.  **Access the application**
    Open your browser and navigate to `http://localhost:3000` (or your configured port).

## Payment Setup

- Airwallex environment variables are documented in [.env.example](/home/tayo/projects/web-anomaly-rush/.env.example)
- Deployment notes are in [DEPLOYMENT.md](/home/tayo/projects/web-anomaly-rush/DEPLOYMENT.md)
- Product and reference analysis are in [docs/mobile-game-web-topup-reference-analysis.md](/home/tayo/projects/web-anomaly-rush/docs/mobile-game-web-topup-reference-analysis.md)

## Database Notes

- `SQLite` remains the default for local development and lightweight single-instance usage.
- `PostgreSQL` is the recommended production target for multi-user order and payment flows.
- `MySQL` is also supported when your hosting or team is already standardized on `InnoDB`.
- You can configure database connectivity either with `DATABASE_URL` or the `DB_*` variables in [.env.example](/home/tayo/projects/web-anomaly-rush/.env.example).

## API Docs

Swagger / OpenAPI docs are available after the app starts:

```bash
http://127.0.0.1:3000/api-docs
```

Raw spec:

```bash
http://127.0.0.1:3000/api-docs.json
```

## Timeline Sync

To push the timeline CSV into a Google Apps Script web app, use:

```bash
npm run sync:timeline -- --endpoint "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec"
```

You can also store the endpoint in `.env` as `TIMELINE_SHEET_WEBHOOK_URL` and then run:

```bash
npm run sync:timeline
```

Useful flags:

- `--dry-run` to print payloads without sending requests
- `--limit 5` to send only the first 5 rows
- `--csv docs/global-topup-project-timeline-2026.csv` to choose another CSV file

## Workflow Standards

This repo aims to stay easy to read for both product tracking and engineering work.

- Use `develop` as the main integration branch for ongoing work.
- Keep commits focused and readable with Conventional Commits.
- Update `CHANGELOG.md` and version references for release-worthy batches.
- Keep execution notes and task evidence synchronized in:
  - [docs/global-topup-project-timeline-2026.md](/home/tayo/projects/web-anomaly-rush/docs/global-topup-project-timeline-2026.md)
  - [docs/global-topup-project-timeline-2026.csv](/home/tayo/projects/web-anomaly-rush/docs/global-topup-project-timeline-2026.csv)
  - task checkpoint docs under [docs](/home/tayo/projects/web-anomaly-rush/docs)
- Treat docs as part of the deliverable: when flow, scope, or validation changes, the docs should change too.

For repo workflow details, see [CONTRIBUTING.md](/home/tayo/projects/web-anomaly-rush/CONTRIBUTING.md).

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## 📜 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.
