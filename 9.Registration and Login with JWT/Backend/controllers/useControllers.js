import { student } from "../models/studentModel.js";
import bcrypt from "bcryptjs";

export const Register = async (req, res) => {
    console.log(req.body);

    const data = await student.findOne({ email: req.body.email });


    if (data == null) {
        if (req.body.password == req.body.confirmpwd) {
            const hashpassword = await bcrypt.hash(req.body.password, 10);
            await student.create({ email: req.body.email , password: hashpassword });
            
            res.status(200).json({
                msg: "Student Added Successfully!"
            });
        }
        else {
            res.status(202).json({
                msg: "Password Doesn't Match"
            });
        }
    }
    else {
        res.status(202).json({
            msg: "Student Already Exists"
        });
    }
}


export const Login = (req,res)=>{
    console.log("Request Recived");
    console.log("req.body : " , req.body);
    console.log("req.params : " ,req.params);
    console.log("req.query : " ,req.query);
}