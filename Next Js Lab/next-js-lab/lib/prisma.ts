import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import { PrismaClient } from '@prisma/client'

const adapter = new PrismaMariaDb({
       host:"localhost",
       port:3306,
       password:"jainish12345",
       database:"users_db",
})
// const adapter = new PrismaMariaDb({
//   host: 'localhost', // your database host
//   user: 'your_username', // your database username
//   password: 'your_password', // your database password
//   database: 'your_database', // optional, your database name
// })
export const Prisma= new PrismaClient({adapter})

