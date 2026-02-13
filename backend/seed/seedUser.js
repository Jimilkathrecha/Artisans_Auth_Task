require("dotenv").config();
const bcrypt = require("bcrypt");
const db = require("../config/db");

const seedUser = async () => {
  try {
    const email = "test@example.com";
    const plainPassword = "Test@123";

    const [existing] = await db.query(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      console.log("User already exists.");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    await db.query(
      "INSERT INTO users (email, password_hash) VALUES (?, ?)",
      [email, hashedPassword]
    );

    console.log("User created successfully!");
    console.log("Email: test@example.com");
    console.log("Password: Test@123");

    process.exit();

  } catch (error) {
    console.error("Seeder error:", error);
    process.exit(1);
  }
};

seedUser();
