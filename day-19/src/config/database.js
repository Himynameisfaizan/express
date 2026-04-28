import mongoose from "mongoose";
import { config } from "./config.js";

const connectToDb = async ()=>{
    await mongoose.connect(config.MONGO_URI).then(()=>{
        console.log("Database is connected")
    }).catch((err)=>{
        console.log(`Something is wrong in database: ${err}`)
    })
}

export default connectToDb