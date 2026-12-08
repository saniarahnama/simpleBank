# Simple Banking System

A simple banking application built with HTML, CSS, and JavaScript. This project simulates basic banking operations, including user registration, account management, deposits, withdrawals, and money transfers between users.

All user and account data are stored in the browser's **LocalStorage**.

## Features

### User Authentication

- User registration and login.
- Each user must register before logging in.
- Individual user accounts and profiles.

### User Profile

- View personal account information.
- Change account password.

### Box Management

- Create personal account boxes.
- Delete existing boxes.
- Deposit money into boxes.
- Withdraw money from boxes.

### Money Transfers

- Transfer money to other registered users using their unique User ID.
- Perform transactions through the `make-transaction` section.

### Transaction History

- View deposit and withdrawal history.
- Track account transactions in the `transactions` section.

### Admin Panel

A default admin account is available with the following credentials:

| Field    | Value   |
| -------- | ------- |
| User ID  | `admin` |
| Password | `admin` |

The admin can:

- View and delete registered users.
- Change users' passwords.
- Modify users' account balances.

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- LocalStorage

## Getting Started

1. Clone the repository:
   https://github.com/saniarahnama/simpleBank.git

2. Open the project folder in VS Code.

3. Install the **Live Server** extension if you haven't already.

4. Right-click on `index.html` and select **Open with Live Server**.

5. Register a new account or log in using an existing account.

## Important Note

This project is developed for learning and demonstration purposes only.

- Data is stored locally in the browser using LocalStorage.
- It does not use a backend server or database.
- Authentication and admin credentials are managed on the client side.
- It is not suitable for real banking operations or storing sensitive financial information.

## Author

Sania Rahnama pour
