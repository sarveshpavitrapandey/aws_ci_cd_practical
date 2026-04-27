import mongoose from "mongoose";
export const dbConnect = ()=>{
    mongoose.connect(process.env.MONGO_URL , {
        dbName: "MonkTrail"
})
    .then((c)=>{
        console.log(`MongoDB connected with server: ${c.connection.host}`);
    }).catch(err=>{
        console.log(`MongoDB connection failed due to ${err.message}`);});
}