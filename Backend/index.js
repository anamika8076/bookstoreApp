import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bookRoute from './route/book.route.js';
import userRoute from './route/user.route.js';
import cors from 'cors';

const app = express();
dotenv.config()
const PORT = process.env.PORT || 4000
const URI = process.env.MongoDBURI
app.use(express.json());

try{
  mongoose.connect(URI)
  console.log("Connected to MongoDB")
}catch(error){
  console.error("Error connecting to MongoDB:", error)
}

app.use(cors());


app.use("/book",bookRoute);
app.use("/user",userRoute);

app.listen(PORT, () => {
  console.log(`Example app listening on port ${ PORT}`)
})
