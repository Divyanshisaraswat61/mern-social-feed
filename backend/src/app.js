const express = require("express")
const multer = require("multer")  //multer ek middleware h jo form data ko read kr skta h jo body me aayega
const uploadFile = require("./services/storage.service")
const postModel = require("./models/post.model")
const cors=require("cors")




const app = express()
app.use(cors())//middleware to connect backend with frontend 
app.use(express.json()) //middleware 


const upload = multer({ storage: multer.memoryStorage() })//

app.post("/create-post", upload.single("image"), async (req, res) => {   //jo key pass kr rhe h postman me vahi name upload me likhna h
    console.log(req.body) //body me jo bhi data h vo console pr ya terminal pr aayega lekin file nhi aa rhi isse only caption aa rha h 
    console.log(req.file)//file me jo dt hoga means jo file bheji h vo buffer format me aayegi use upload krenge imagekit docs nodejs select krke pr jisse vo convert ho jaye 

    const result = await uploadFile(req.file.buffer)
    //  buffer jo aa rha h file se use store kr rhe h result me 
    const post = await postModel.create({
        image: result.url,
        caption: req.body.caption
    }) 

    return res.status(201).json({

        message: "post created successfully",
        post
    })


})


// post ko access ke liye get
app.get("/posts", async (req, res) => {
    const posts = await postModel.find()

    return res.status(200).json({
        message: 'post fetched successfully',
        posts
    })
})


module.exports = app;

