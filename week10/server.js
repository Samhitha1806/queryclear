const express = require("express");
const app = express();
app.use(express.json());
app.use("/students",require("./students"));
app.listen(3000,()=>console.log("Server running at http://localhost:3000"));
