# 🧠 Smart Job Tracker

> An AI-powered job application tracker built with Spring Boot, Kafka, and LLaMA — because spreadsheets weren't cutting it.

[![Java](https://img.shields.io/badge/Java-17-orange?style=flat-square&logo=openjdk)](https://openjdk.org/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.x-brightgreen?style=flat-square&logo=springboot)](https://spring.io/projects/spring-boot)
[![Apache Kafka](https://img.shields.io/badge/Apache%20Kafka-3.x-black?style=flat-square&logo=apachekafka)](https://kafka.apache.org/)
[![React](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)](https://react.dev/)
[![Docker](https://img.shields.io/badge/Docker-Compose-blue?style=flat-square&logo=docker)](https://docs.docker.com/compose/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

---

## 📌 Overview

**Smart Job Tracker** is a full-stack application that helps you track job applications, generate AI-powered cover letters, and analyze your application patterns — all in one place.

Built with an event-driven architecture using **Apache Kafka**, the app processes application events asynchronously and uses the **Groq API (LLaMA)** to give intelligent insights on each application.

---

## 📸 Screenshots

> **Screenshot guide below each placeholder — take these after running the app locally.**

### 1. Dashboard — Application Overview

<!-- 📷 SCREENSHOT TO TAKE:
     Open the app → go to the main dashboard (/).
     Make sure you have 5–10 sample job entries added.
     Capture the full page showing the stats cards (Total Applied, Interviews, Offers, Rejected)
     and the list/table of applications below.
     Ideal size: full browser window, light or dark mode — your choice, just be consistent.
-->

![Dashboard](screenshots/dashboard.png)

---

### 2. Add New Application — Form

<!-- 📷 SCREENSHOT TO TAKE:
     Click "Add Application" / the + button to open the form modal or page.
     Fill in sample data: Company = "Atlassian", Role = "Backend Engineer",
     Status = "Applied", Date = today's date.
     Capture the form fully filled but BEFORE submitting.
-->

![Add Application Form](screenshots/add-application-form.png)

---

### 3. Application Detail — AI Insights Panel

<!-- 📷 SCREENSHOT TO TAKE:
     Click on any application card/row to open the detail view.
     Scroll to the AI section where the Groq/LLaMA response is shown
     (cover letter suggestion or job fit analysis).
     Capture the detail panel with the AI-generated text visible.
-->

![AI Insights](screenshots/ai-insights.png)

---

### 4. Kafka Event Log (Optional but impressive)

<!-- 📷 SCREENSHOT TO TAKE:
     Run the app with Docker Compose.
     Open your terminal and show the Kafka consumer logs after adding an application.
     You should see the consumed event printed in the logs.
     Capture the terminal output — use a dark terminal for best contrast.
     Command: docker-compose logs -f kafka  OR  your consumer service logs.
-->

![Kafka Logs](screenshots/kafka-event-log.png)

---

### 5. Application Status Filter

<!-- 📷 SCREENSHOT TO TAKE:
     On the dashboard, click a status filter (e.g., "Interview" or "Rejected").
     The list should update to show only filtered applications.
     Capture the filtered state — make sure the active filter button/tab looks highlighted.
-->

![Status Filter](screenshots/status-filter.png)

---

## 🏗️ Architecture

```
┌─────────────┐     HTTP      ┌──────────────────┐
│  React UI   │ ────────────► │  Spring Boot API  │
│  (Vite)     │               │  (REST Controllers)│
└─────────────┘               └────────┬─────────┘
                                        │
                              ┌─────────▼─────────┐
                              │   Kafka Producer   │
                              └─────────┬─────────┘
                                        │  Topic: job-events
                              ┌─────────▼─────────┐
                              │   Kafka Consumer   │
                              └─────────┬─────────┘
                                        │
                              ┌─────────▼─────────┐
                              │   Groq API (LLaMA) │
                              │   AI Insights      │
                              └────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer        | Technology                        |
|--------------|-----------------------------------|
| Backend      | Java 17, Spring Boot 3.x          |
| Messaging    | Apache Kafka, ZooKeeper           |
| AI           | Groq API (LLaMA 3)                |
| Frontend     | React 18, Tailwind CSS, Vite      |
| Database     | MySQL / PostgreSQL                |
| Auth         | JWT (Spring Security)             |
| DevOps       | Docker, Docker Compose            |

---

## 🚀 Getting Started

### Prerequisites

- Java 17+
- Docker & Docker Compose
- Node.js 18+
- A [Groq API key](https://console.groq.com/) (free tier works)

### 1. Clone the repository

```bash
git clone https://github.com/Prathamesh-495/smart-job-tracker.git
cd smart-job-tracker
```

### 2. Configure environment variables

Create an `application.properties` or `.env` file:

```properties
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/job_tracker
spring.datasource.username=root
spring.datasource.password=yourpassword

# Kafka
spring.kafka.bootstrap-servers=localhost:9092

# Groq API
groq.api.key=your_groq_api_key_here
groq.model=llama3-8b-8192
```

### 3. Start Kafka with Docker Compose

```bash
docker-compose up -d
```

This starts ZooKeeper and Kafka broker locally.

### 4. Run the Spring Boot backend

```bash
./mvnw spring-boot:run
```

Backend runs at `http://localhost:8080`

### 5. Run the React frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`

---

## 📡 API Endpoints

| Method | Endpoint                    | Description                        |
|--------|-----------------------------|------------------------------------|
| GET    | `/api/applications`         | Get all job applications            |
| POST   | `/api/applications`         | Add a new application               |
| PUT    | `/api/applications/{id}`    | Update application status           |
| DELETE | `/api/applications/{id}`    | Delete an application               |
| GET    | `/api/applications/{id}/ai` | Get AI insights for an application  |

---

## ⚙️ Kafka Topics

| Topic           | Producer         | Consumer         | Purpose                         |
|-----------------|------------------|------------------|---------------------------------|
| `job-events`    | REST Controller  | AI Service       | Triggers AI analysis on new app |
| `status-update` | Update Endpoint  | Notification Svc | Tracks status changes           |

---

## 🤖 AI Integration

When a new job application is added, a Kafka event is published to the `job-events` topic. The consumer picks it up and calls the **Groq API** with a prompt built from the job details, returning:

- Personalized cover letter snippet
- Skills gap analysis
- Application strength score (1–10)

> Groq's free tier is used instead of Gemini due to regional quota restrictions.

---

## 📁 Project Structure

```
smart-job-tracker/
├── src/
│   └── main/
│       ├── java/com/prathamesh/jobtracker/
│       │   ├── controller/       # REST endpoints
│       │   ├── service/          # Business logic
│       │   ├── repository/       # JPA repositories
│       │   ├── model/            # JPA entities
│       │   ├── kafka/
│       │   │   ├── producer/     # Kafka producers
│       │   │   └── consumer/     # Kafka consumers
│       │   └── ai/               # Groq API integration
│       └── resources/
│           └── application.properties
├── frontend/                     # React + Vite + Tailwind
├── docker-compose.yml            # Kafka + ZooKeeper setup
└── README.md
```

---

## 🔮 Upcoming Features

- [ ] Resume upload and parsing
- [ ] Email reminders for follow-ups
- [ ] Analytics dashboard (application funnel)
- [ ] OAuth2 login (Google)

---

## 🧑‍💻 Author

**Prathamesh**
- GitHub: [@Prathamesh-495](https://github.com/Prathamesh-495)
- Project: [smart-job-tracker](https://github.com/Prathamesh-495/smart-job-tracker)

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.