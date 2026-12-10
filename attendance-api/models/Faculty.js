import mongoose from "mongoose";

const facultySchema = mongoose.Schema({
    name : {
        type : String,
        require : true
    },

    email : {
        type : String,
        require : true,
        unique : true
    },

    password : {
        type : String,
        require : true
    },

    confirm : {
        type : String,
        require : true
    },

},{timestamps : true});

const Faculty = mongoose.model("Faculty",facultySchema);

export default Faculty;