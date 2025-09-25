Users api

Overview

    > This project basically implements a simple Node.js Express API with a GET endpoint /users/:id that retrieves a user document from a MongoDB Atlas collection named users.
    > The endpoint will accept a user ID as a route parameter which will validates the ID format and queries MongoDB for a user whose age is greater than 21. 
    > This returns the user details in JSON format. If the user is not found or the ID is invalid, appropriate 404 or 400 error responses are returned gracefully.

Project structure

    /project-root
    |-- index.js         # Main server and app startup
    |-- db.js            # MongoDB connection manager
    |-- routes/
        |-- users.js    # Users API route handler
    |-- .env             # Environment variables
    |-- package.json

Start the server:

    npx nodemon index.js

Tech used:
    . Node
    . MongoDB
    .Postman

Store variables:
    .dotenv

Accessing/ Testing users data with:

    http://localhost:3000/users/<object id>

MongodB Connection with db, collection:

![alt text](image.png)

Sample output:

![alt text](image-1.png)

![alt text](image-2.png)

![alt text](image-3.png)