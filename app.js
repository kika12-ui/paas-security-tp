const express = require("express");
const jwt = require("jsonwebtoken");


const app = express();
app.use(express.json());

const SECRET_KEY =  "secret123";
const PORT = process.env.Port || 3000;

app.post("/login", function(req, res) {
const username = req.body.username && req.body.username;
const password = req.body.password && req.body.password;

if(username === "admin" && password === "1234") {
const token = jwt.sign({ user: username }, SECRET_KEY, { expiresIn: "1h" });
return res.json({ message: "connexion reussie", token:token});
}
return res.status(401).json({ message: "Identifiants invalides"});
});

function authenticateToken(req, res, next){
console.log("HEADERS RECUS :", req.headers);
const authHeader = req.headers["authorization"];
if (!authHeader) return res.status(401).json({message: "Token manquant" });

const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : authHeader;
jwt.verify(token, SECRET_KEY, function(err, decoded) {
if (err) return res.status(401).json({ message: "Token invalide ou expire" });
req.user = decoded;
next();
});
}

app.get("/data", authenticateToken,function(req, res) {
res.json({ data: "voici vos donéees secrétes", user: req.user.user });
});

app.listen(PORT, function () {
console.log("serveur demaré sur le port " + PORT);
});



