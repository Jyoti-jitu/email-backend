# Email Service with React Frontend

This project consists of a Node.js backend using Express and Resend to send emails, and a React frontend using Vite.

## Prerequisites

- Node.js installed
- A Resend API key in `.env` file in the root directory (`RESEND_API_KEY=...`)

## Project Structure

- `index.js`: Backend server (Express)
- `sendEmail.js`: Email sending logic
- `frontend/`: React frontend application

## Setup & Run

### 1. Start the Backend

Open a terminal in the root directory (`/home/jitu/Desktop/thapa/jitu`) and run:

```bash
npm install
node index.js
```

The server will start on `http://localhost:3000`.

### 2. Start the Frontend

Open a new terminal, navigate to the `frontend` directory, and run:

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173` (or similar).

## Usage

1. Open the frontend URL in your browser.
2. Enter the recipient's email, subject, and HTML content.
3. Click "Send Email".
4. Check the backend terminal for logs or the frontend for a success message.
