import express from 'express'
import mongoose from 'mongoose'
import { config } from 'dotenv'
import userRouter from './Routes/user.js'
import contactRouter from './Routes/contact.js'

const app = express();

config();

app.use(express.json());

app.use('/api/user', userRouter);
app.use('/api/contact', contactRouter);

app.get('/', (req, res) => {
  res.json({ message: "hiee" });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected ✅");

    app.listen(process.env.PORT || 3000, () => {
      console.log("Server running");
    });
  })
  .catch((err) => console.log(err));