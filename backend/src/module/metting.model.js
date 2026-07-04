import mongoose, { Schema } from "mongoose";


const mettingSchema = new Schema({
    user_id : {
    
        type : String
    },

    mettingCode : {
    
        type : String,
        require : true
    },

    date : {
        type : date ,
        default : Date.now,
        require : true
    }
})


const Metting = mongoose.model("Metting", mettingSchema);
export{Metting};