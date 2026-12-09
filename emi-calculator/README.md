# Loan EMI Calculator

A responsive Loan EMI Calculator built using React.js that helps users calculate their monthly loan EMI, total interest, and total payment based on the loan amount, annual interest rate, and loan tenure.

## Project Overview

This project allows users to enter their loan details and instantly calculate their monthly EMI. It provides a simple and user-friendly interface with interactive input fields and sliders.

## Features

- Enter loan amount in Indian Rupees (₹).
- Enter annual interest rate.
- Select loan tenure in years or months.
- Interactive sliders for loan amount and interest rate.
- Automatic monthly EMI calculation.
- Displays total interest payable.
- Displays total payment amount.
- Input validation for incorrect values.
- Responsive user interface.
- Real-time calculation when inputs change.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Vite

## EMI Calculation Formula

EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)

Where:

- P = Principal loan amount
- R = Monthly interest rate
- N = Total number of monthly installments

For zero interest rates, EMI is calculated as:

EMI = Principal Amount / Number of Months

## Project Structure

```text
emi-calculator/
│
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd emi-calculator
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in browser

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173/
```

## How to Use

1. Enter the loan amount.
2. Adjust the loan amount using the slider if required.
3. Enter the annual interest rate.
4. Adjust the interest rate using the slider.
5. Enter the loan tenure.
6. Select Years (Yr) or Months (Mo).
7. View the calculated monthly EMI.
8. Check the total interest and total payment.

## Validation

The application checks for:

- Empty input fields.
- Loan amount greater than zero.
- Interest rate between 0% and 100%.
- Valid loan tenure.
- Maximum loan tenure of 50 years (600 months).

## Author

Arshitha

## Project Purpose

Developed as part of the Frontend Developer.