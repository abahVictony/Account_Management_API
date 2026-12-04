require('dotenv').config()
require('./database/database')

const multer = require('multer')

const express = require('express')
const PORT = process.env.PORT

const app = express()
const userRouter = require('./routes/userRouter')

app.use(express.json())
app.use(userRouter)

app.use((err, req, res, next)=>{
    if (err instanceof multer.MulterError) {
        return res.status(400).json({
            message: err.message
        })
    }
})

app.listen(PORT, ()=>{
    console.log(`Server is running at PORT: ${PORT}`);
})