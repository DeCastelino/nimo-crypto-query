# API Endpoints for Searching and Maintaining search history of prices of cryptocurrencies

This repository contains the solution for the Nimo Industries Backend technical assessment. It implements a serverless API with two microservices deployed on AWS.

## 🏗 Architecture

The solution uses a **100% Serverless** architecture hosted on AWS:

* **Infrastructure as Code:** AWS SAM (Serverless Application Model)
* **Runtime:** Node.js
* **Database:** Amazon DynamoDB (Serverless)
* **Notifications:** Amazon SES (Simple Email Service)
* **External Data:** CoinGecko API

### Microservices
1.  **Crypto Price & Email Service:** Fetches the current price of a cryptocurrency from CoinGecko, logs the search to DynamoDB, and sends a notification email via AWS SES.
2.  **History Service:** Retrieves the log of all previous search queries from DynamoDB.

---

## 🚀 Prerequisites

Before deploying, ensuring the following tools are installed:

* **AWS CLI** (Configured with Administrator permissions)
* **AWS SAM CLI**
* **Node.js** (v24.x or later)
* **Git**

---

## ⚙️ Configuration & Setup

To run this project with your own email address, you must perform the following configuration steps before deploying.

### 1. Verify Email in AWS SES
Because AWS SES runs in a "Sandbox" environment by default, you must verify the email address that will send and receive the notifications.

1.  Log in to the **AWS Console**.
2.  Navigate to **Amazon SES** -> **Verified identities**.
3.  Click **Create identity**.
4.  Select **Email address**, enter your email (e.g., `example@nimo.com`), and verify it via the link sent to your inbox.

### 2. Update the Code
You need to update the application to use the email address you just verified.

**Step A: Update Infrastructure Permissions**
Open `template.yaml` and find the `SESCrudPolicy` section (approx. line 35).Update the `IdentityName` value:

```yaml
        - SESCrudPolicy:
            IdentityName: "YOUR_VERIFIED_EMAIL@example.com" # <--- Update this
