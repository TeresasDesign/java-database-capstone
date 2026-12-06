# Smart Clinic Management System – Database Schema Design

## 1. Relational Database Design (MySQL – `cms`)

Structured entities with strict referential integrity, unique constraints, and transactional requirements are stored in MySQL (`cms` database).

### Tables

#### `admin`

Stores clinic administrator credentials.

- `id` (`BIGINT`, Primary Key, `AUTO_INCREMENT`)
- `username` (`VARCHAR(100)`, `NOT NULL`, `UNIQUE`)
- `password` (`VARCHAR(255)`, `NOT NULL`)

#### `doctor`

Stores registered physicians and their medical specialties.

- `id` (`BIGINT`, Primary Key, `AUTO_INCREMENT`)
- `name` (`VARCHAR(100)`, `NOT NULL`)
- `specialty` (`VARCHAR(50)`, `NOT NULL`)
- `email` (`VARCHAR(150)`, `NOT NULL`, `UNIQUE`)
- `password` (`VARCHAR(255)`, `NOT NULL`)
- `phone` (`VARCHAR(10)`, `NOT NULL`)

#### `doctor_available_times`

Collection table mapping each doctor to their available consultation time slots (`@ElementCollection`).

- `doctor_id` (`BIGINT`, Foreign Key -> `doctor(id)`)
- `available_times` (`VARCHAR(50)`, e.g., `'09:00-10:00'`)

#### `patient`

Stores registered patient demographics and login credentials.

- `id` (`BIGINT`, Primary Key, `AUTO_INCREMENT`)
- `name` (`VARCHAR(100)`, `NOT NULL`)
- `email` (`VARCHAR(150)`, `NOT NULL`, `UNIQUE`)
- `password` (`VARCHAR(255)`, `NOT NULL`)
- `phone` (`VARCHAR(10)`, `NOT NULL`)
- `address` (`VARCHAR(255)`, `NOT NULL`)

#### `appointment`

Links doctors and patients to scheduled or completed consultation times.

- `id` (`BIGINT`, Primary Key, `AUTO_INCREMENT`)
- `doctor_id` (`BIGINT`, `NOT NULL`, Foreign Key -> `doctor(id)`)
- `patient_id` (`BIGINT`, `NOT NULL`, Foreign Key -> `patient(id)`)
- `appointment_time` (`DATETIME`, `NOT NULL`)
- `status` (`INT`, `NOT NULL` — `0` = Scheduled, `1` = Completed)

---

## 2. Document Database Design (MongoDB – `prescriptions`)

Flexible medical prescription records are stored in MongoDB in the `prescriptions` collection so schema attributes can evolve without altering relational tables.

### Collection: `prescriptions`

```json
{
  "_id": "6751a2b3c4d5e6f7a8b9c0d1",
  "patientName": "Alice Johnson",
  "appointmentId": 1,
  "medication": "Amoxicillin 500mg",
  "dosage": "1 capsule three times daily for 7 days",
  "doctorNotes": "Take after meals and finish the full course."
}
```
