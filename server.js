import express from 'express'
import mongoose from 'mongoose'
import bodyParser from 'express'
import {User} from './Models/Users.js'
import bcrypt from 'bcryptjs'
import { register } from './Controllers/user.js'
import userRouter from './Routes/user.js'
import contactRouter from './Routes/contact.js'
import { config } from 'dotenv'

const app = express();

app.use(bodyParser.json())

config({path : ".env"});

app.use('/api/user', userRouter)

app.use('/api/contact' , contactRouter)


app.get('/', (req,res)=>{
    res.json({message : "hiee"})
})


mongoose.connect( process.env.MONGO_URI,
    {
        dbName:"Practice"
    }
).then(()=>console.log("MongoDb connected....!")).catch((err)=>console.log(err))



const port = process.env.PORT;

app.listen(port , ()=> console.log(`server is running on port ${port}`))