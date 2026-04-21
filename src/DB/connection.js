


import mongoose from "mongoose";
const connectDB=async ()=>{
    await mongoose.connect("mongodb://localhost:27017/gymmate").then(res=>{
        
    }).catch(err=>{
        console.log(`fail to connect on DB`);
        
    })
}

export default connectDB