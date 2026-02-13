const express = require("express");
const db = require("../config/db");
const authenticateToken = require("../middleware/authmiddleware");
const router = express.Router();


/** /me */
router.get("/", authenticateToken, async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT id, email, password_hash, created_at FROM users WHERE id = ?",
            [req.user.id]
        );

        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});


module.exports = router;
