# Programming Q&A Project

A **full-stack web application** where users can ask any programming-related question and get answers from a large dataset stored in PostgreSQL. This project demonstrates how to connect a **React frontend**, a **Spring Boot backend**, and a **PostgreSQL database**.

---

## Project Overview

This project allows users to ask programming questions (like "What is Java?" or "Explain OOP") and get answers instantly. It works with a **large dataset of programming Q&A** (can handle 1000+ entries). 

**How it works:**
1. The user types a question in the React frontend.  
2. The frontend sends the question to the Spring Boot backend using a GET request.  
3. The backend searches the PostgreSQL database for the best matching answer.  
4. The backend returns the answer to the frontend, and the user sees it on the page.  

---

## Features

- **Ask programming questions:** Type any question and get an answer.  
- **Large dataset support:** Can handle thousands of questions and answers efficiently.  
- **Responsive UI:** Clean React frontend that works on desktop and mobile.  
- **GET API:** The backend provides a GET endpoint, so other apps can also use it.  
- **Styled interface:** Background image, styled text areas, buttons, and answer boxes for a modern look.

---

## Technologies Used

| Layer         | Technology            | Purpose                                      |
|---------------|---------------------|---------------------------------------------|
| Backend       | Spring Boot          | Create REST APIs, process requests          |
| Backend DB    | PostgreSQL           | Store Q&A dataset and perform search        |
| Frontend      | React.js             | User interface and fetch API responses      |
| Frontend CSS  | CSS / Inline Styles  | Layout and styling                          |
| Tools         | Postman              | Test backend API endpoints                  |
| Language      | Java, JavaScript     | Programming languages used                  |

---


**Explanation:**
- **backend/** contains all Java code for the server.
- **frontend/** contains all React code for the UI.
- **dataset/** is your CSV file with all questions and answers.
- **public/** contains images and static files for the frontend.


