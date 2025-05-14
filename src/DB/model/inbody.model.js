
import mongoose  from "mongoose";
const inbodyschema=mongoose.Schema({
weight:{
    type:Number,
    required:true
},
length:{
    type:Number,
    required:true
},
age: {
    type:Number,
    min:5,
    required:true
},
gender:{
    type:String
},
workoutdays:{
    type:String,
    required:true
},
goal:{
    type:String,
    required:true

},

    userId:{
        type:mongoose.Types.ObjectId,
        ref:"user",
    },



    //-------------------------------------------------------
    dietPlan: { type: mongoose.Schema.Types.ObjectId, ref: "DietPlan" } // ربط جدول التغذية



},{
    timestamps:true
}
)
export const inbodymodel= mongoose.model('inbody',inbodyschema)