# Personal Portfolio Management System

## 1. Project Information

**Course:** Web Technologies 2 (Back End)  
**Student:** Dayana Orynbassarova  
**Group:** SE-2510

## 2. Introduction

The Personal Portfolio Management System is a REST API developed using Node.js and Express.js.

The purpose of this project is to create an application for managing personal profile information.

The API allows users to create, view, update, and delete profiles. It also includes data validation and error handling.

## 3. Technologies

The following technologies were used in this project:

- **Node.js** – used to run JavaScript on the server.
- **Express.js** – used to create the server and API routes.
- **JavaScript** – used to write the application code.
- **Postman** – used to test API requests and responses.

## 4. Project Structure

The project uses the Model-View-Controller (MVC) architecture. The code is divided into separate files to make it easier to understand and manage.

```text
portfolio-management/
│
├── controllers/
│   └── profileController.js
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
│   ├── get-all.png
│   ├── get-by-id.png
│   ├── post.png
│   ├── put.png
│   ├── delete.png
│   ├── validation-post.png
│   ├── validation-put.png
│   ├── not-found.png
│   ├── unknown-route.png
│   └── error-500.png
│
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

**Main files and their purposes:**

- `models/profileModel.js` – stores profile data.
- `controllers/profileController.js` – contains functions for managing profiles.
- `routes/profileRoutes.js` – defines the API endpoints.
- `middleware/validateProfile.js` – checks if all required profile fields are provided.
- `app.js` – creates the Express application, connects routes, and handles errors.

## 5. Installation and Setup

To run the project locally, follow these steps.

**Step 1.** Clone the repository:

```bash
git clone https://github.com/dayana-orynbassarova/portfolio-management.git
```

**Step 2.** Open the project directory:

```bash
cd portfolio-management
```

**Step 3.** Install the required dependencies:

```bash
npm install
```

**Step 4.** Start the server:

```bash
node app.js
```

If the server starts successfully, the following message will appear:

```text
Server is running on port 3000
```

The application is available at:

`http://localhost:3000`

## 6. API Endpoints

The API supports the following operations:

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/profiles` | Get all profiles |
| GET | `/api/profiles/:id` | Get a profile by ID |
| POST | `/api/profiles` | Create a new profile |
| PUT | `/api/profiles/:id` | Update an existing profile |
| DELETE | `/api/profiles/:id` | Delete a profile |

## 7. Profile Information

Each profile contains the following fields:

- **ID** – a unique identifier of the profile.
- **Name** – the person's name.
- **Email** – the person's email address.
- **Professional Title** – the person's professional role or title.
- **Biography** – a short description about the person.

## 8. Data Validation and Error Handling

The application uses middleware to check profile information before creating or updating a profile.

All four required fields must be provided: name, email, professional title, and biography.

The application also handles errors and returns the appropriate HTTP status codes.

| Status Code | Description |
|---|---|
| 200 | The request was successful. |
| 201 | A new profile was created. |
| 400 | Required profile information is missing. |
| 404 | The requested profile or route was not found. |
| 500 | An unexpected server error occurred. |

## 9. Testing

The application was tested using Postman. I checked all API requests to make sure they work correctly.

**GET – Get all profiles**

This request shows all profiles.

![GET all profiles](screenshots/get-all.png)

**GET – Get profile by ID**

This request shows one profile by its ID.

![GET profile by ID](screenshots/get-by-id.png)

**POST – Create a profile**

This request adds a new profile.

![POST profile](screenshots/post.png)

**PUT – Update a profile**

This request changes the information of an existing profile.

![PUT profile](screenshots/put.png)

**DELETE – Delete a profile**

This request removes a profile.

![DELETE profile](screenshots/delete.png)

**POST – Data validation**

I tested the request without all required fields. The application returned a 400 error.

![POST validation](screenshots/validation-post.png)

**PUT – Data validation**

I also tested the update request with missing fields. The application returned a 400 error.

![PUT validation](screenshots/validation-put.png)

**404 – Profile not found**

I tested a request for a profile that does not exist. The application returned a 404 error.

![Profile not found](screenshots/not-found.png)

**404 – Unknown route**

I tested a route that does not exist. The application returned a 404 error.

![Unknown route](screenshots/unknown-route.png)

**500 – Internal server error**

I tested the error-handling middleware using a temporary test route. The application returned a 500 error.

![Internal server error](screenshots/error-500.png)

All tests worked as expected.

## 10. Limitations

The profile data is stored in an array in the application. This means that all changes are lost when the server is restarted. A database is not used in this version of the project.

## 11. Conclusion

During this project, I learned how to create a REST API using Node.js and Express.js.

I practiced working with MVC architecture, CRUD operations, routing, middleware, data validation, and error handling.

This assignment helped me understand how the main parts of a backend application work together.