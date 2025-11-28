import express from 'express'

import cors from 'cors'

import 'dotenv/config'

import path from 'path'

import { fileURLToPath } from 'url'

import { connectDB } from './config/db.js'
import userRouter from './routes/userRoutes.js'
import resumeRouter from './routes/resumeRoutes.js'
const __filename=fileURLToPath(import.meta.url)
const __dirname=path.dirname(__filename)
const app=express()
const PORT=4000
//connecting to db
connectDB()
app.use(cors())
//middleware
app.use(express.json())
app.use('/api/auth',userRouter)
app.use('/api/resume',resumeRouter)

app.use(
    '/uploads',
    express.static(path.join(__dirname,'uploads'),{
serHeaders:(res,_path)=>{
    res.set('Access-Control-Allow-Origin','http://localhost:4000/')
}
})
)

app.get('/',(req,res)=>{
    res.send("API is working")
})

app.listen(PORT,()=>{
    console.log('Server is running')
})
