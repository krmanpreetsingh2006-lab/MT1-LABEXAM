# Vehicle Management System

A Node.js backend project implementing a **Vehicle Management System** in two parts:
- **Part A (`httpServer.js`)**: A core HTTP server built using only Node.js built-in `http` and `fs` modules on port `3000`.
- **Part B (`expressApp.js`)**: A full RESTful CRUD API built using **Express.js** on port `4000`.

Both parts store vehicle records in memory using JavaScript arrays (no external database).

---

## Technologies Used

- **Node.js** (built-in `http` and `fs` modules)
- **Express.js** (`^5.3.0`)
- **JavaScript (ES6)**
- **Git & GitHub** for version control

---

## Project Folder Structure

```text
MT1-LABEXAM/
├── .git/
├── node_modules/
├── public/
│   └── info.html
├── screenshots/
├── .gitignore
├── expressApp.js
├── httpServer.js
├── package-lock.json
├── package.json
└── README.md
```

---

## Installation Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/krmanpreetsingh2006-lab/MT1-LABEXAM.git
   cd MT1-LABEXAM
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

---

## Commands to Start Both Servers

Both servers can be started independently from separate terminal windows:

- **Start Part A (Core HTTP Server on port `3000`)**:
  ```bash
  npm run start:http
  ```
  Or directly:
  ```bash
  node httpServer.js
  ```

- **Start Part B (Express CRUD API on port `4000`)**:
  ```bash
  npm run start:express
  ```
  Or directly:
  ```bash
  node expressApp.js
  ```

---

## Part A: HTTP Server Routes (`http://localhost:3000`)

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/` | Returns an HTML welcome page |
| `GET` | `/vehicles` | Returns all vehicle records in JSON |
| `GET` | `/about` | Returns application information in JSON |
| `GET` | `/info` | Serves `public/info.html` using `fs.readFile()` |
| `POST` | `/add-vehicle` | Accepts JSON vehicle details and adds to the array |

---

## Part B: Express CRUD API Endpoints (`http://localhost:4000`)

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/vehicles` | Retrieve all vehicle records |
| `GET` | `/vehicles/:id` | Retrieve a single vehicle by ID |
| `POST` | `/vehicles` | Add a new vehicle record |
| `PUT` | `/vehicles/:id` | Update an existing vehicle record by ID |
| `DELETE` | `/vehicles/:id` | Delete a vehicle record by ID |

---

## Sample JSON Request Body

Use the following JSON structure for `POST /vehicles` (and `POST /add-vehicle` in Part A):

```json
{
  "id": 4,
  "vehicleName": "Tata Nexon",
  "vehicleNumber": "PB10XY9999",
  "type": "SUV",
  "price": 1100000
}
```

For `PUT /vehicles/:id`:

```json
{
  "vehicleName": "Hyundai Creta SX",
  "vehicleNumber": "HR26AB1234",
  "type": "SUV",
  "price": 1650000
}
```

---

## Expected HTTP Status Codes

| Status Code | Meaning |
| --- | --- |
| `200 OK` | Successful `GET`, `PUT`, or `DELETE` request |
| `201 Created` | Vehicle successfully created via `POST` |
| `400 Bad Request` | Invalid JSON, missing required fields, invalid ID, duplicate ID, or non-positive price |
| `404 Not Found` | Vehicle ID does not exist or invalid route |
| `500 Internal Server Error` | Server error (e.g., `public/info.html` cannot be read in Part A) |

---

## Testing Instructions

1. Start `httpServer.js` on port `3000` and test `GET /`, `GET /vehicles`, `GET /about`, `GET /info` in a browser or Postman, and `POST /add-vehicle` in Postman/curl.
2. Start `expressApp.js` on port `4000` and test all CRUD endpoints in Postman:
   - `GET http://localhost:4000/vehicles`
   - `GET http://localhost:4000/vehicles/1`
   - `POST http://localhost:4000/vehicles`
   - `PUT http://localhost:4000/vehicles/1`
   - `DELETE http://localhost:4000/vehicles/1`
3. Test error cases:
   - Invalid JSON payload (`400`)
   - Missing required fields (`400`)
   - Negative or non-numeric price (`400`)
   - Non-existing vehicle ID such as `/vehicles/999` (`404`)

---

## GitHub Repository

- **Repository**: [krmanpreetsingh2006-lab/MT1-LABEXAM](https://github.com/krmanpreetsingh2006-lab/MT1-LABEXAM)
- **Branch**: `main`
