# PEP Platform - System Workflow & Technology Stack Documentation

**Student Performance Analyzer & Parental Engagement Platform (PEP)**

---

## 🛠️ 1. Complete Technology Stack

| Layer | Technology Used | Description & Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | **Next.js 14 (App Router)** | Modern React framework for server/client component rendering, routing, and fast performance. |
| **Language** | **TypeScript** | Strict type definitions (`Role`, `Student`, `Mark`, `AttendanceRecord`, `AIInsight`) for full runtime safety. |
| **Styling & Theme** | **Tailwind CSS** | Custom design system enforcing soft SaaS purple theme (`#7C3AED`), rounded cards (`rounded-xl`), and soft shadows (`shadow-sm`). |
| **Typography** | **Google Fonts (Poppins & Inter)** | **Poppins** for headings (`font-heading`) and **Inter** for body text (`font-sans`). |
| **Iconography** | **Lucide React** | Consistent modern icons (`Shield`, `GraduationCap`, `Users`, `Brain`, `Award`, etc.). |
| **Backend Framework** | **Java 17 + Spring Boot 3** | Robust REST API server handling data persistence, authentication, and business logic. |
| **ORM & Persistence** | **Spring Data JPA / Hibernate** | Object-relational mapping between Java entities and database tables. |
| **Database** | **PostgreSQL 16** | Relational SQL database for storing users, students, marks, attendance, and audit logs. |
| **Security & Auth** | **Spring Security + JWT** | JSON Web Tokens for stateless authentication and role-based access control (`ADMIN`, `TEACHER`, `PARENT`). |
| **AI Analytics Engine** | **Claude AI API + Rule Engine** | Anthropic Claude AI API (`/v1/messages`) integrated with deterministic metric calculations. |

---

## 🧠 2. Step 3: AI Rule Engine Processing & Risk Matrix

When new student data (marks or attendance records) is submitted:

### System Calculations:
1. **Average Score**: Total Marks / Number of Subjects
2. **Attendance %**: (Present Days / Total Days) * 100
3. **Weak Subjects**: Flagged if Subject Score < 55%
4. **Risk Level Matrix**:
   - `CRITICAL`: Average < 50% OR Attendance < 70%
   - `HIGH`: Average < 60% OR Weak Subjects >= 2
   - `MEDIUM`: Average < 70%
   - `GOOD`: Average >= 70%

---

## 🤖 3. Claude AI API Integration (`/v1/messages`)

Calculated student metrics are sent to **Claude AI API** ([lib/claude-ai.ts](file:///c:/Users/Dinesh%27s%20Laptop/Documents/PEP/lib/claude-ai.ts)) to generate:
- **AI Insights**: Short 2-sentence summary of academic trajectory.
- **Root Cause Analysis**: Diagnosis of underlying performance factors.
- **Actionable Recommendations**: Customized practice sheets, tutorial videos, and teacher briefing requests.
- **Parent & Teacher Alerts**: Attendance alerts (<75%) and weak subject warnings.
