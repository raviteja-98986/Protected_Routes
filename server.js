const express = require("express");
const cors = require("cors");
const jwt=require("jsonwebtoken");
const app = express();
const PORT = 5000;
const SECRET_KEY = "mySuperSecretKey";

app.use(cors({
    origin: "http://localhost:5173"
}));


app.use(express.json());
app.post('/login',(req,res)=>{
    const access_token=jwt.sign(req.body,SECRET_KEY);
    res.json({
        message:"access_token generated successfully",
        access_token
    });
})
app.get("/", (req, res) => {
    res.send(`Server is running on port ${PORT}`);
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
