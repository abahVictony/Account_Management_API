require('dotenv').config()
require('./database/database')

const express = require('express')
const PORT = process.env.PORT

const app = express()
const userRouter = require('./routes/userRouter')

app.use(express.json())
app.use(userRouter)

app.listen(PORT, ()=>{
    console.log(`Server is running at PORT: ${PORT}`);
})