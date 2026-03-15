# BiteSpeed Identity Reconciliation API

A backend service that identifies and links customer contacts across multiple purchases using email and phone numbers.

This project is built as part of the **BiteSpeed Backend Task – Identity Reconciliation**.

---

## 📌 Problem Statement

Customers may place orders using different emails and phone numbers.  
The system must identify if multiple orders belong to the **same customer**.

Example:

| Email | Phone |
|------|------|
| lorraine@hillvalley.edu | 123456 |
| mcfly@hillvalley.edu | 123456 |

Both belong to the **same person** because the phone number matches.

The system should:

- Store contact information
- Link related contacts together
- Identify the **primary contact**
- Return consolidated contact information

---

## 🏗️ Tech Stack

- **Node.js**
- **TypeScript**
- **Express.js**
- **Prisma ORM**
- **SQLite Database**

---

## 📂 Project Structure

```
bitespeed
│
├── prisma
│   └── schema.prisma
│
├── src
│
│   ├── controllers
│   │   └── identifyController.ts
│
│   ├── routes
│   │   └── identifyRoutes.ts
│
│   ├── services
│   │   └── identifyService.ts
│
│   ├── prisma
│   │   └── prismaClient.ts
│
│   ├── types
│   │   └── contactTypes.ts
│
│   ├── utils
│   │   └── responseFormatter.ts
│
│   ├── app.ts
│   └── server.ts
│
├── .env
├── dev.db
├── package.json
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone <your-repository-url>
cd bitespeed
```

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Setup Environment Variables

Create a `.env` file in the root directory.

```
DATABASE_URL="file:./dev.db"
PORT=3000
```

---

### 4️⃣ Run Database Migration

```bash
npx prisma migrate dev --name init
```

---

### 5️⃣ Generate Prisma Client

```bash
npx prisma generate
```

---

### 6️⃣ Start the Server

```bash
npm run dev
```

Server will run at:

```
http://localhost:3000
```

---

## 🚀 API Endpoint

### Identify Contact

```
POST /identify
```

### Request Body

```json
{
  "email": "test@example.com",
  "phoneNumber": "1234567890"
}
```

---

### Response Example

```json
{
  "contact": {
    "primaryContactId": 1,
    "emails": [
      "test@example.com",
      "another@example.com"
    ],
    "phoneNumbers": [
      "1234567890"
    ],
    "secondaryContactIds": [2]
  }
}
```

---

## 🔄 How Identity Reconciliation Works

1. The API receives an email and/or phone number.
2. The system searches existing contacts with matching email or phone.
3. If no contact exists:
   - A new **primary contact** is created.
4. If a match exists:
   - The system links contacts together.
5. The **oldest contact becomes the primary contact**.
6. All other contacts become **secondary contacts**.
7. A consolidated response is returned.

---

## 🗄️ Database Schema

### Contact Table

| Field | Type |
|-----|-----|
| id | Int |
| phoneNumber | String |
| email | String |
| linkedId | Int |
| linkPrecedence | primary / secondary |
| createdAt | DateTime |
| updatedAt | DateTime |
| deletedAt | DateTime |

---

## 🧪 Testing the API

You can test the API using:

- Postman
- Thunder Client
- cURL

Example request:

```bash
curl -X POST http://localhost:3000/identify \
-H "Content-Type: application/json" \
-d '{"email":"test@example.com","phoneNumber":"123456"}'
```

---

## 🌐 Deployment

The API can be deployed using:

- **Render**
- **Railway**
- **Vercel (Serverless)**

---

## 👨‍💻 Author

**Gaurav Verma**

Backend Developer | Software Engineering Enthusiast

---

## 📄 License

This project is created for the **BiteSpeed Backend Assignment**.