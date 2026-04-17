# School Management API

## Features
- Add School
- List Schools sorted by distance

## Endpoints

POST /api/addSchool  
GET /api/listSchools?latitude=xx&longitude=xx  

## Deployment
Render + aiven


## 📌 Overview
This project implements RESTful APIs using Node.js, Express.js, and MySQL to manage school data.  
It allows users to add new schools and retrieve a list of schools sorted by proximity to a given location.

---

## 🛠 Tech Stack
- Node.js
- Express.js
- MySQL (Aiven Cloud)
- Render (Deployment)
- Postman (API Testing)

---

## 🌐 Base URL

https://eduschool-2bo8.onrender.com/



---

## 📂 Database Schema

### Table: `schools`

| Field      | Type         | Description              |
|------------|-------------|--------------------------|
| id         | INT (PK)     | Unique school ID         |
| name       | VARCHAR(255) | School name              |
| address    | VARCHAR(255) | School address           |
| latitude   | FLOAT        | Latitude coordinate      |
| longitude  | FLOAT        | Longitude coordinate     |

---

## 🚀 API Endpoints

### 1️⃣ Add School

**Endpoint:**

    POST /api/addSchool


**Description:**  
    Adds a new school to the database after validating input.

**Request Body:**
```json
    {
    "name": "ABC School",
    "address": "Delhi",
    "latitude": 28.7041,
    "longitude": 77.1025
    }
```

    Success Response:

    {
    "message": "School added successfully"
    }


2️⃣ List Schools

    Endpoint:

        GET /api/listSchools

    Description:
        Returns all schools sorted by distance from the user's location.

    Query Parameters:

        Parameter	Type	Description
        latitude	FLOAT	User latitude
        longitude	FLOAT	User longitude

    Example Request:

        GET /api/listSchools?latitude=28.7&longitude=77.1

            Success Response:

            [
            {
                "id": 1,
                "name": "ABC School",
                "address": "Delhi",
                "latitude": 28.7041,
                "longitude": 77.1025,
                "distance": 1.23
            }
            ]


📍 Distance Calculation

    Distance is calculated using the Haversine Formula.

⚙️ Installation & Setup
    1. Clone Repository
        git clone https://github.com/your-username/school-api.git
        cd school-api


2. Install Dependencies
    npm install

3. Configure Environment Variables

  Create a .env file:

    DB_HOST=your_host
    DB_USER=your_user
    DB_PASS=your_password
    DB_NAME=defaultdb
    DB_PORT=23660
    PORT=3000


4. Run Server

    # node server.js


🧪 Testing

    APIs can be tested using Postman.


📦 Deployment

 # Deployed on Render.

📎 Deliverables
    Source Code (GitHub Repository)
    Live API Endpoint
    Postman Collection Link


## Postman testing results included in Google Drive folder.
    https://drive.google.com/drive/folders/11QmuFLai5K1a3vg4wAAyVB_lguC-GtRS?usp=sharing
