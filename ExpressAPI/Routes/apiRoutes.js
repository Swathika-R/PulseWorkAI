import express from "express";

const router = express.Router();

// 1. Get all students
router.get("/students", (req, res) => {
    res.json({ message: "All students fetched" });
});

// 2. Add student
router.post("/students", (req, res) => {
    res.json({ message: "Student added", data: req.body });
});

// 3. Get student by ID
router.get("/students/:id", (req, res) => {
    res.json({ message: "Student details", id: req.params.id });
});

// 4. Update student
router.put("/students/:id", (req, res) => {
    res.json({ message: "Student updated", id: req.params.id });
});

// 5. Delete student
router.delete("/students/:id", (req, res) => {
    res.json({ message: "Student deleted", id: req.params.id });
});

// 6. Get users
router.get("/users", (req, res) => {
    res.json({ message: "All users fetched" });
});

// 7. Add user
router.post("/users", (req, res) => {
    res.json({ message: "User added", data: req.body });
});

// 8. Register
router.post("/register", (req, res) => {
    res.json({ message: "Registration successful" });
});

// 9. Get profile
router.get("/profile", (req, res) => {
    res.json({ message: "Profile fetched" });
});

// 10. Dashboard
router.get("/dashboard", (req, res) => {
    res.json({ message: "Dashboard loaded" });
});

export default router;