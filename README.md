 <div align="center">

# ConnectSpace – Student Contact Portal

### Cognifyz Full Stack Development Internship

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-B4CA65?style=for-the-badge&logo=ejs&logoColor=black)

**Level 1 – Beginner | Task 1**

</div>

---

## About The Project

**ConnectSpace** is a simple and responsive student contact portal developed as part of the Cognifyz Full Stack Development Internship.

The application allows users to submit their name, email address, and message through a contact form. The submitted information is processed by a Node.js and Express.js server, validated on the server side, and displayed on a confirmation page using EJS templates.

## Features

- Clean and responsive user interface.
- Contact form with name, email, and message fields.
- Express.js server for handling form submissions.
- POST endpoint (`/submit`) for processing user data.
- Server-side validation for required fields.
- Email format validation.
- Dynamic server-side rendering using EJS.
- Success page displaying submitted information.
- Navigation back to the contact form.

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Form structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic |
| Node.js | Server-side runtime |
| Express.js | Backend framework |
| EJS | Server-side rendering |

## Project Structure

```text
Task-1-HTML-Express-EJS/
│
├── public/
│   └── style.css
│
├── views/
│   ├── index.ejs
│   └── success.ejs
│
├── screenshots/
│   ├── 01-Contact-Form.png
│   ├── 02-Successful-Submission.png
│   └── 03-Form-Validation.png
│
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm
- Visual Studio Code (recommended)

### Installation

**1. Clone the repository or download the project.**

**2. Open the project directory in the terminal.**

**3. Install the dependencies.**

```bash
npm install
```

**4. Start the development server.**

```bash
npm run dev
```

Alternatively, use:

```bash
npm start
```

**5. Open the application in your browser.**

```text
http://localhost:3000
```

## Application Screenshots

### 1. Contact Form

![Contact Form](screenshots/01-Contact-Form.png)

### 2. Successful Form Submission

![Successful Submission](screenshots/02-Successful-Submission.png)

### 3. Form Validation

![Form Validation](screenshots/03-Form-Validation.png)

## How It Works

1. The user opens the ConnectSpace contact form.
2. The user enters their name, email address, and message.
3. The form sends the data to the Express server through a POST request.
4. The server validates the submitted information.
5. If the information is valid, an EJS success page displays the submitted details.
6. If validation fails, the server returns an appropriate error message.

## Learning Outcomes

Through this task, I practised:

- Creating HTML forms.
- Building a basic backend using Node.js and Express.js.
- Handling HTTP GET and POST requests.
- Implementing server-side form validation.
- Using EJS for dynamic page rendering.
- Organizing a basic full-stack project.

## Important Note

This project currently processes and displays submitted information but does not store it permanently in a database.

## Internship Information

| Detail | Information |
|---|---|
| Organization | Cognifyz Technologies |
| Internship | Full Stack Development |
| Level | Level 1 – Beginner |
| Task Number | Task 1 |
| Task Name | HTML Structure and Basic Server Interaction |

---

<div align="center">

**Developed as part of the Cognifyz Full Stack Development Internship.**

</div>