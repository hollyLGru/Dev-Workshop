const dbConfig = (database) => {
  return {
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: database || process.env.DB,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    application_name: process.env.APP_NAME,
  }
}

export default dbConfig
