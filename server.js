 // Name: Renier Quirol - Hands On Activity

 // importing necessary modules

require("dotenv").config();
const express= require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/api/health",(req,res) => {
    res.status(200).json({
        status: "OK",
        message: "SIA <Renier Quirol> Middleware Operational",
        timestamp: new Date(0).toISOString(0),

    });

});

app.listen(PORT,() =>
    console.log(`<Renier Quirol>'s Server running in Port ${PORT}`),
    );