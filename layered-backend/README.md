# Sequelize + PostgreSQL Project Setup (Node.js)

This project demonstrates a clean, layered structure using **Node.js**, **Express**, **Sequelize**, and **PostgreSQL**, with full database migration, model structure, and API routing.

---

## 🧱 1. Dependencies

### ✅ Install Core Dependencies:
```
npm install express sequelize pg pg-hstore dotenv
```

| Package     | Purpose                                         |
|-------------|--------------------------------------------------|
| express     | Web framework for Node.js                        |
| sequelize   | Promise-based ORM for Node.js                    |
| pg          | PostgreSQL driver                                |
| pg-hstore   | Required by Sequelize for PostgreSQL             |
| dotenv      | Load environment variables from `.env` file      |

---

### ✅ Install Dev Dependencies:
```
npm install --save-dev nodemon sequelize-cli
```

| Package        | Purpose                                                 |
|----------------|----------------------------------------------------------|
| nodemon        | Auto-restarts server during development                  |
| sequelize-cli  | CLI tool to manage models, migrations, and seeders       |

---

## 🔁 2. Scripts in `package.json`

```
"scripts": {
  "start": "node server.js",     // For production: npm start
  "dev": "nodemon server.js"     // For development: npm run dev
}
```

---

## 🗃️ 3. Sequelize `dialect` Explanation

Inside `config/config.js`:
```js
development: {
  username: "postgres",
  password: 1234,
  database: "demodb",
  host: "localhost",
  dialect: "postgres"
}
```

> **dialect** tells Sequelize which type of database you're using.

### Supported Dialects:
- postgres
- mysql
- mariadb
- sqlite
- mssql

---

## 📁 4. Initialize Sequelize

```
npx sequelize-cli init
```

### This creates the following structure:
```
/config
  └── config.json or config.js
/models
  └── index.js
/migrations --> Sequelize migration files for DB schema versioning
/seeders  --> Seed dummy data into your DB
```

### 🧠 What does `/models/index.js` do?
a.It’s the central loader and initializer for all Sequelize models in your app.
b. You don’t have to require() each model manually throughout your app — this file does it automatically.

Instead of doing this in every file:  
const User = require('./models/user');
const Post = require('./models/post');

You just do:
const db = require('./models');
const { User, Post } = db;

---

## 🔐 5. Database Connection Setup

In `models/index.js`:
```js
const env = process.env.NODE_ENV || 'development';
const config = require(__dirname + '/../config/config.js')[env];
```

This selects the correct configuration (dev, test, prod) based on environment.
Access config key in model/index.js from config.js file for connect database 

---

### ✅ Connection Logic:

connect database by this code which present in model/index.js file
```js
if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  sequelize = new Sequelize(config.database, config.username, config.password, config);
}
```

### 🔐 When using `use_env_variable`:
Connect database by this code which present in model/index.js file

if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  sequelize = new Sequelize(config.database, config.username, config.password, config);
}
  

# the condition written in if means that if there is a key named use_env_variable in your config.js file then using that it will connect directly to the database
for example --> 
     in config.js file 
     production: {
        use_env_variable: 'DATABASE_URL',
        dialect: 'postgres'
    }

    in env file
    DATABASE_URL=postgres://postgres:1234@localhost:5432/mydb

    * This one string (DATABASE_URL) contains all connection details:

    Username: postgres
    Password: 1234
    Host: localhost
    Port: 5432
    DB name: mydb

---

## 🧬 6. Generate Model & Migration

```
npx sequelize-cli model:generate --name User --attributes name:string,email:string
```

### This will:
# This command is part of the Sequelize CLI tool, and we use it to:
npx  -->	Runs a CLI tool without installing it globally
sequelize-cli -->	The Sequelize command-line interface tool
model:generate -->	A Sequelize CLI command to generate both model & migration files
--name User  -->	The name of your model (will become a Users table by default)
--attributes name:string,email:string	-->  The fields you want in your table (column name + data type)


# Automatically generate:
a. model file (User.js inside /models)
b. migration file (inside /migrations)
      → This defines what the table will look like in your PostgreSQL DB

## 📦 7. Run Migration

```
npx sequelize-cli db:migrate
```
✅ This runs the `up` method in the migration file and creates the table in the DB.

---

## 🔄 8. Undo Migration

```
npx sequelize-cli db:migrate:undo
```
🔁 This runs the `down` method from migration file and removes the table.

---

## 📚 9. Project Structure: Layered Folders

Create the following folders:
```
/controllers     --> Business logic for requests
/services        --> Reusable functions that interact with DB
/routes          --> Define API routes
/models          --> Sequelize models
```

---

## 🛠️ 10. Main Server Files

Create two files:
- `server.js`: Start the server
- `app.js`: Load middleware, routes, and app logic

✅ `server.js` is clean and only bootstraps the app.

---

## 🔄 11. Routing, Controllers, and Services

### Example:
- `routes/user.routes.js` → maps routes to controller
- `controllers/user.controller.js` → handles logic
- `services/user.service.js` → interacts with DB

---

## ✅ Final Notes

- ✅ All setup done using Sequelize CLI
- ✅ Tables created using migrations
- ✅ Database connection based on environment
- ✅ Clean MVC-style layered architecture

---

## 📌 Useful Commands

| Command                             | Purpose                            |
|-------------------------------------|-------------------------------------|
| `npx sequelize-cli init`           | Initialize Sequelize folders        |
| `npx sequelize-cli model:generate` | Create model + migration            |
| `npx sequelize-cli db:migrate`     | Run migration (create table)        |
| `npx sequelize-cli db:migrate:undo`| Undo migration (drop table)         |

---


