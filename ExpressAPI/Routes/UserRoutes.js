import express from "express";

const router = express.Router();

router.get("/users/check", (req, res) => {
    res.status(200).json({
        valid: true
    });
});

export default router;