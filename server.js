const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const User = require("./models/User");

const app = express();

app.use(cors());
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/UserDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Home Route
app.get("/", (req, res) => {
    res.send("Server is running!");
});

// Get All Users
app.get("/users", async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add User
app.post("/users", async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();

        res.status(201).json({
            message: "User Added Successfully",
            user
        });

    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

// Update User
app.put("/users/:id", async (req, res) => {

    try {

        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json({
            message: "User Updated Successfully",
            user
        });

    } catch (err) {

        res.status(400).json({
            message: err.message
        });

    }

});

// Delete User
app.delete("/users/:id", async (req, res) => {

    try {

        await User.findByIdAndDelete(req.params.id);

        res.json({
            message: "User Deleted Successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});