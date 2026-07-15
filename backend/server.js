require("dotenv").config();  //yahn humne dotenv ko import kiya h or config ko call kiya h jisse .env ke var ko access kr ske 
const app=require("./src/app")
const connectDB = require("./src/db/db")
const dns=require("dns")

// change DNS:

dns.setServers(["1.1.1.1","8.8.8.8"]);


app.listen(3000,()=>{
    console.log("listening at port 3000")
})

connectDB()
