require('dotenv').config();

module.exports = {
  "development": {
    "username": "user",
    "password": "password",
    "database": "crud_api",
    "host": "localhost",
    "dialect": "postgres",
    "port": 5430,
  },
  "test": {
    "username": "root",
    "password": null,
    "database": "database_test",
    "host": "127.0.0.1",
    "dialect": "postgres"
  },
  "production": {
    "username": process.env.DB_USER,
    "password": process.env.DB_PASS,
    "database": process.env.DB_NAME,
    "host": process.env.DB_HOST,
    "port": process.env.DB_PORT ? Number(process.env.DB_PORT) : "5432",
    "dialect": "postgres"
  }
}
