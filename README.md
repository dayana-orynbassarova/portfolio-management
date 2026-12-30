# Personal Portfolio Management System

## 1. Project Information

**Course:** Web Technologies 2 (Back End)  
**Student:** Dayana Orynbassarova  
**Group:** SE-2510  
**Assignment:** Assignment 3 – PostgreSQL Integration

## 2. Introduction

This project is a Personal Portfolio Management System created using Node.js and Express.js.

The API is used to manage personal profiles. Users can create, view, update, and delete profiles.

In this assignment, I connected the API to a PostgreSQL database. Now profile information is saved in the database and is not lost when the server restarts.

## 3. Technologies

I used the following technologies:

- **Node.js** – to run the application.
- **Express.js** – to create the API.
- **JavaScript** – to write the code.
- **PostgreSQL** – to store profile information.
- **pg** – to connect Node.js with PostgreSQL.
- **dotenv** – to store database settings.
- **Postman** – to test API requests.
- **pgAdmin 4** – to manage the database.

## 4. Project Structure

The project uses MVC architecture. The code is divided into different folders and files.

```text id="b5jd7w"
portfolio-management/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── profileController.js
│
├── database/
│   ├── schema.sql
│   └── seed.sql
│
├── middleware/
│   └── validateProfile.js
│
├── models/
│   └── profileModel.js
│
├── routes/
│   └── profileRoutes.js
│
├── screenshots/
│
├── .env
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

**Main files:**

- `db.js` – connects the application to PostgreSQL.
- `profileModel.js` – contains database queries.
- `profileController.js` – handles API requests.
- `profileRoutes.js` – contains API routes.
- `validateProfile.js` – checks profile data.
- `schema.sql` – creates the profiles table.
- `seed.sql` – adds three initial profiles.
- `app.js` – starts the server.

## 5. Installation and Setup

**Step 1.** Clone the repository:

```bash
git clone https://github.com/dayana-orynbassarova/portfolio-management.git
```

**Step 2.** Open the project folder:

```bash
cd portfolio-management
```

**Step 3.** Install dependencies:

```bash
npm install
```

**Step 4.** Create a PostgreSQL database named:

```text
portfolio_db
```

**Step 5.** Create a `.env` file in the project folder:

```env
PGHOST=localhost
PGPORT=5432
PGDATABASE=portfolio_db
PGUSER=postgres
PGPASSWORD=your_password
```

Replace `your_password` with your PostgreSQL password.

**Step 6.** Run `schema.sql` and `seed.sql` in pgAdmin Query Tool.

**Step 7.** Start the server:

```bash
node app.js
```

If everything works correctly, the terminal shows:

```text
Connected to database: portfolio_db
Server is running on port 3000
```

The API runs at `http://localhost:3000`.

## 6. Database

I created a PostgreSQL database called `portfolio_db` with a table named `profiles`.

The table contains these fields:

| Field | Description |
|---|---|
| id | Unique profile ID |
| name | Person's name |
| email | Email address |
| professional_title | Professional title |
| bio | Short biography |
| created_at | Date when the profile was created |

The ID and creation date are generated automatically by PostgreSQL.

I also added three initial profiles:

- Louis Lim – Backend Developer
- Amber Liu – Frontend Developer
- Jay Park – Data Analyst

## 7. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/profiles` | Get all profiles |
| GET | `/api/profiles?title=developer` | Filter profiles by title |
| GET | `/api/profiles/:id` | Get one profile |
| POST | `/api/profiles` | Create a profile |
| PUT | `/api/profiles/:id` | Update a profile |
| DELETE | `/api/profiles/:id` | Delete a profile |

## 8. Validation and Error Handling

I added validation for profile information.

The following fields are required:

- Name
- Email
- Professional title

The bio field is optional.

The API also checks email format and profile IDs.

These are the main status codes used in the project:

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Profile created |
| 204 | Profile deleted |
| 400 | Invalid or missing data |
| 404 | Profile or route not found |
| 409 | Email already exists |
| 500 | Server error |

## 9. Testing with Postman

I tested the API using Postman.

**GET – Get all profiles**

I checked if all profiles were returned from the database.

![GET all profiles](screenshots/get-all.png)

**GET – Filter profiles**

I used the title parameter to find developer profiles.

![GET filter](screenshots/get-filter.png)

**GET – Get profile by ID**

I checked if I could get one profile by its ID.

![GET by ID](screenshots/get-by-id.png)

**POST – Create profile**

I created a new profile named Jake.

The API returned `201 Created`.

![POST](screenshots/post.png)

**PUT – Update profile**

I changed Jake's professional title to Data Engineer.

The API returned `200 OK`.

![PUT](screenshots/put.png)

**POST – Duplicate email**

I tried to create another profile with the same email.

The API returned `409 Conflict`.

![Duplicate email](screenshots/duplicate-email.png)

**POST – Validation**

I sent a request without the name field.

The API returned `400 Bad Request`.

![Validation](screenshots/validation-post.png)

**DELETE – Delete profile**

I deleted Jake's profile.

The API returned `204 No Content`.

![DELETE](screenshots/delete.png)

**GET – Check deleted profile**

I tried to get Jake's profile again.

The API returned `404 Not Found`.

![Not found](screenshots/not-found.png)

## 10. Data Persistence

I also checked if the data stays in the database after restarting the server.

First, I created a new profile. Then I stopped and started the server again.

After that, I sent a GET request and the profile was still there.

This showed that the data was saved in PostgreSQL correctly.

## 11. Conclusion

During this assignment, I learned how to connect a Node.js application to a PostgreSQL database.

I practiced working with SQL queries, database connections, MVC architecture, and CRUD operations.

I also learned how to use environment variables and handle different API errors.

This assignment helped me understand how a backend application works with a database.