import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Faculty from "./models/Faculty.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import auth from "./middleware/auth.js";
import Attendance from "./models/Attendance.js";
dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGODB_URI).then(() => {
    console.log("Database Connected");
}).catch((error) => {
    console.log("Database Error", error.message);
});

// app.post("/register", async (req, res) => {
//     // const { name, email, password } = req.body;
//     const existUser = await Faculty.findOne({ email: req.body.email });

//     if (existUser) {
//         res.status(409).json({
//             msg: "Email already exists"
//         });
//     }

//     const hashPassword = await bcrypt.hash(req.body.password, 10);

//     const facultyData = await Faculty.create({
//         name: req.body.name,
//         email: req.body.email,
//         password: hashPassword
//     });

//     res.status(200).json({
//         msg: "Faculty registered successfully",
//         faculty: facultyData
//     });

// });

// app.post("/login", async (req, res) => {
//     // const { email, password } = req.body;

//     const existUser = await Faculty.findOne({ email: req.body.email });

//     if (!existUser) {
//         res.status(404).json({
//             msg: "Faculty not found"
//         });
//     }

//     // Compare password
//     const isMatch = await bcrypt.compare(req.body.password,existUser.password);

//     if (!isMatch) {
//         res.status(401).json({
//             msg: "Invalid password"
//         });
//     }

//     const token = jwt.sign(
//         {email: existUser.email},
//         process.env.JWT_SECRET_KEY,
//         {expiresIn : "1h"}
//     )

//     res.status(200).json({
//         msg: "Login successfully",
//         token : token,
//     });


// });



app.post("/register", async (req, res) => {
    const existfaculty = await Faculty.findOne({ email: req.body.email });

    if (!existfaculty) {
        if (req.body.password == req.body.confirm) {
            const hashpassword = await bcrypt.hash(req.body.password, 10);

            const faculty = await Faculty.create({
                name: req.body.name,
                email: req.body.email,
                password: hashpassword
            });

            res.json({
                msg: "Faculty Registration Successfully!",
                faculty: faculty
            })
        }
        else {
            res.json({
                msg: "Invalid Password"
            })
        }
    } else {
        res.json({
            msg: "Faculty is Exist"
        })
    }

});

app.post("/login", async (req, res) => {
    const existfaculty = await Faculty.findOne({ email: req.body.email });
    console.log("Existing Faculty:", existfaculty);

    if (existfaculty) {
        const isMatch = await bcrypt.compare(req.body.password, existfaculty.password);

        if (isMatch) {
            const token = jwt.sign(
                { id: existfaculty._id },
                process.env.JWT_SECRET_KEY,
                { expiresIn: "1h" }
            )

            res.json({
                msg: "Login successfully",
                token: token,
            });
        }
        else {
            res.json({
                msg: "Invalid Password",
            });
        }

    }
    else {
        res.json({
            msg: "Faculty not found",
        });
    }

});

app.get("/profile", auth, (req, res) => {
    res.json({
        msg: "Profile accessed successfully",
        info: req.info
    });
});


app.post("/attendance", auth, async (req, res) => {
    try {

        if (!["Present", "Absent"].includes(req.body.status)) {
            res.json({
                msg: "Please enter Present or Absent"
            });
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const existAttendance = await Attendance.findOne({
            facultyId: req.info.id,
            createdAt: { $gte: today }
        });

        if (existAttendance) {
            res.json({
                msg: "Attendance already marked today"
            });
        }

        const attendanceData = await Attendance.create({
            facultyId: req.info.id,
            status: req.body.status
        });

        res.status(201).json({
            msg: "Attendance marked successfully",
            attendance: attendanceData
        });

    } catch (error) {
        res.json({
            msg: error.message
        });
    }
});


app.get("/attendance/today", auth, async (req, res) => {
    try {

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        const tomorrow = new Date(today);

        tomorrow.setDate(tomorrow.getDate() + 1);

        const attendanceData = await Attendance.find({
            facultyId: req.info.id,
            createdAt: {
                $gte: today,
                $lt: tomorrow
            }
        });

        res.json({
            msg: "Today's Attendance",
            attendance: attendanceData
        });

    } catch (error) {
        res.json({
            msg: error.message
        });
    }
});



app.listen(process.env.PORT, () => {
    console.log("Server Running");
});