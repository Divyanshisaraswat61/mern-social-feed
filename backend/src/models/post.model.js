const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({

    image: {
        type: String,
        required: true,
    },

    caption: {
        type: String,
        required: true,
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    // Like System
    likes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],

    // Comment System (abhi se add kar do)
    comments: [
        {
            user: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            },
            text: {
                type: String
            },
            createdAt: {
                type: Date,
                default: Date.now
            }
        }
    ]

}, {
    timestamps: true
});

// Post Collection
const postModel = mongoose.model("post", postSchema);

module.exports = postModel;