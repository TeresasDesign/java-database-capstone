# Smart Clinic Management System – Architecture Design

## Section 1: Architecture Summary

The Smart Clinic Management System is built on a three-tier Spring Boot architecture combining server-rendered Spring MVC with Thymeleaf templates for Admin and Doctor dashboards alongside JSON-based REST APIs for Patient, Appointment, and Prescription modules. All incoming requests pass through either MVC or REST controllers into a unified Service Layer that enforces business rules, validation, and JWT authentication. Data persistence is split across two databases: MySQL (via Spring Data JPA `@Entity` models) for structured relational entities (Admin, Doctor, Patient, Appointment) and MongoDB (via Spring Data MongoDB `@Document` models) for flexible prescription records.

## Section 2: Numbered Flow of Data and Control

1. **User Interface Layer:** Users interact with server-rendered Thymeleaf dashboards (AdminDashboard, DoctorDashboard) in the browser or with client-side REST consumers (PatientDashboard, Appointments, PatientRecord) via HTTP/JSON.
2. **Controller Layer:** Requests are routed by URL path and HTTP method to either Thymeleaf MVC Controllers (returning `.html` views) or `@RestController` endpoints (accepting and returning JSON payloads).
3. **Service Layer:** Controllers delegate processing to the Service Layer, which applies business rules (such as doctor availability validation and JWT token verification) and coordinates cross-entity workflows.
4. **Repository Layer:** Services invoke Spring Data JPA repositories for relational MySQL operations or Spring Data MongoDB repositories for document-based prescription operations.
5. **Database Access:** MySQL executes SQL queries against normalized relational tables (`admin`, `doctor`, `patient`, `appointment`), while MongoDB reads and writes BSON/JSON documents in the `prescriptions` collection.
6. **Model Binding:** Retrieved database records are mapped back into Java domain objects—`@Entity` classes for MySQL rows and `@Document` classes for MongoDB documents.
7. **Response Rendering / Serialization:** Bound models are either injected into Thymeleaf templates to render dynamic HTML pages or serialized into JSON responses returned to REST API clients.
