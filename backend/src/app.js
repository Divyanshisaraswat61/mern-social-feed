const express = require("express")
const multer = require("multer")  //multer ek middleware h jo form data ko read kr skta h jo body me aayega
const uploadFile = require("./services/storage.service")
const postModel = require("./models/post.model")
const cors = require("cors")
const bcrypt = require("bcrypt") //password ko hash krne ke liye
const jwt = require("jsonwebtoken") //login ke baad token generate krne ke liye
const userModel = require("./models/user.model")
const auth = require("./middleware/auth.middleware")

const app = express()

app.use(cors())//middleware to connect backend with frontend
app.use(express.json()) //middleware

// register API
// yahn user signup krega

app.post("/register", async (req, res) => {

    try {

        const { name, email, password } = req.body

        const user = await userModel.findOne({ email })

        if (user) {

            return res.status(400).json({
                message: "User already exists"
            })

        }

        const hashedPassword = await bcrypt.hash(password, 10)
        //password ko encrypt kr diya

        const newUser = await userModel.create({

            name,
            email,
            password: hashedPassword

        })

        return res.status(201).json({

            message: "User Registered Successfully",

            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }

        })

    }

    catch (err) {

        return res.status(500).json({

            message: err.message

        })

    }

})


// login API
// yahn user login krega

app.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body

        const user = await userModel.findOne({ email })

        if (!user) {

            return res.status(404).json({

                message: "User not found"

            })

        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {

            return res.status(401).json({

                message: "Invalid Password"

            })

        }

        const token = jwt.sign(

            {
                id: user._id,
                email: user.email
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "7d"
            }

        )

        return res.status(200).json({

            message: "Login Successful",

            token,

            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }

        })

    }

    catch (err) {

        return res.status(500).json({

            message: err.message

        })

    }

})

const upload = multer({ storage: multer.memoryStorage() })

//post create krne ki API
//auth middleware check krega ki user login h ya nhi

app.post("/create-post", auth, upload.single("image"), async (req, res) => {

    try {

        console.log(req.body) //body me jo bhi data h vo console pr ya terminal pr aayega lekin file nhi aa rhi isse only caption aa rha h
        console.log(req.file)//file me jo dt hoga means jo file bheji h vo buffer format me aayegi use upload krenge imagekit docs nodejs select krke pr jisse vo convert ho jaye

        //agr image upload nhi hui to error de denge

        if (!req.file) {

            return res.status(400).json({

                message: "Image is required"

            })

        }

        const result = await uploadFile(req.file.buffer)
        //buffer jo aa rha h file se use store kr rhe h result me

        const post = await postModel.create({

            image: result.url,
            caption: req.body.caption,
            user: req.user.id

        })

        return res.status(201).json({

            message: "post created successfully",
            post

        })

    }

    catch (err) {

        return res.status(500).json({

            message: err.message

        })

    }

})


// post ko access ke liye get

app.get("/posts", async (req, res) => {

    try {

        const posts = await postModel
            .find()
            .populate("user", "name email")
            .populate("comments.user", "name")   // 👈 Ye line add karni hai
            .sort({ _id: -1 });

        return res.status(200).json({

            message: "post fetched successfully",
            posts

        });

    } catch (err) {

        return res.status(500).json({

            message: err.message

        });

    }

});


// Delete Post API
app.delete("/posts/:id", auth, async (req, res) => {

    try {

        const post = await postModel.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        // Sirf jis user ne post banayi hai wahi delete kar sakta hai
        if (post.user.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can delete only your own post"
            });
        }

        await postModel.findByIdAndDelete(req.params.id);

        return res.status(200).json({
            message: "Post deleted successfully"
        });

    } catch (err) {

        return res.status(500).json({
            message: err.message
        });

    }

});
// Edit Post API
app.put("/posts/:id", auth, upload.single("image"), async (req, res) => {

    try {

        const post = await postModel.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        // Sirf owner edit kar sakta hai
        if (post.user.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can edit only your own post"
            });
        }

        // Caption update
        if (req.body.caption) {
            post.caption = req.body.caption;
        }

        // Agar new image upload hui hai
        if (req.file) {
            const result = await uploadFile(req.file.buffer);
            post.image = result.url;
        }

        await post.save();

        res.status(200).json({
            message: "Post Updated Successfully",
            post
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});
// ================= LIKE / UNLIKE POST =================

app.put("/posts/like/:id", auth, async (req, res) => {

    try {

        const post = await postModel.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        // Check user already liked or not
        const alreadyLiked = post.likes.includes(req.user.id);

        if (alreadyLiked) {

            // Unlike
            post.likes = post.likes.filter(
                (id) => id.toString() !== req.user.id
            );

        } else {

            // Like
            post.likes.push(req.user.id);

        }

        await post.save();

        // Updated post with user details
        const updatedPost = await postModel
            .findById(post._id)
            .populate("user", "name email");

        return res.status(200).json(updatedPost);

    } catch (err) {

        console.log(err);

        return res.status(500).json({
            message: err.message
        });

    }

});
// ================= ADD COMMENT =================

app.post("/posts/comment/:id", auth, async (req, res) => {

    try {

        const { text } = req.body;

        if (!text) {
            return res.status(400).json({
                message: "Comment is required"
            });
        }

        const post = await postModel.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        post.comments.push({
            user: req.user.id,
            text: text
        });

        await post.save();

        const updatedPost = await postModel
            .findById(post._id)
            .populate("user", "name email")
            .populate("comments.user", "name");

        res.status(200).json(updatedPost);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: err.message
        });

    }

});
module.exports = app