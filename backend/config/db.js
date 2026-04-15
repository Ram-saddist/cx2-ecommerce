const mongoose = require("mongoose")
const {GridFSBucket}= require("mongodb")

const connectDB = async (app) => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("DB connected")
        const bucket=new GridFSBucket(mongoose.connection.db,{
            bucketName:"uploads"
        })
        app.locals.bucket=bucket
        console.log("Grif file storage bucket created")
    }
    catch (err) {
        console.log(err)
        process.exit(1);
    }
}

module.exports = connectDB