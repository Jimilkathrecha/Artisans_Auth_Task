const bcrypt = require("bcrypt");

bcrypt.hash("Test@123", 10).then((hash) => {
  console.log("Generated Hash:");
  console.log(hash);
});
