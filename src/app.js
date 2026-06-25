 const express = require("express")
 const authRoutes = require("./routes/auth.routes")
 const userModel = require("./models/user.model")
const cookieParser = require("cookie-parser");
 const app = express()

 app.use(cookieParser());
 app.use(express.json()) // <-- ADD THIS
 app.use("/api/auth",authRoutes)

app.post("/notes", async (req, res) => {
    const data = req.body

    await noteModel.create({
        title: data.title,
        description: data.description
    })

    res.status(201).json({
        message: "Note created"
    })
})

module.exports = app