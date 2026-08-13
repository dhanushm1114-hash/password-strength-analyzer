# Password Strength Analyzer

A web-based Password Strength Analyzer developed as an internship project.

The application evaluates passwords based on length, complexity, common-password usage, repeated characters, and simple patterns. It also provides suggestions and can generate strong passwords.

## Features

- Password length analysis
- Uppercase letter detection
- Lowercase letter detection
- Number detection
- Special character detection
- Password strength rating
- Common-password detection
- Repeated-character detection
- Simple sequence detection
- Security suggestions
- Show/Hide password
- Strong password generator
- Copy password to clipboard
- Dark-themed user interface

## Password Strength Levels

The analyzer evaluates passwords as:

- Not Checked
- Very Weak
- Weak
- Medium
- Strong
- Very Strong

## Technologies Used

- Python
- Flask
- HTML
- CSS
- JavaScript

## Project Structure

```text
TASK 1/
│
├── static/
│   ├── script.js
│   └── style.css
│
├── templates/
│   └── index.html
│
├── app.py
├── common_passwords.txt
├── requirements.txt
├── README.md
└── .gitignore