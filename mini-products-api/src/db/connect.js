import mongoose from "mongoose";

const URL= process.env.URL

const  DB_NAME=process.env.DB_NAME;

export async function connectDb() {

    if(!URL || !DB_NAME){ 
        throw new Error ("Missing URL env var")
    }
    await mongoose.connect(URL,{
         dbName:DB_NAME
        })
    console.log("connexion établie avec succès!!!");
    
}