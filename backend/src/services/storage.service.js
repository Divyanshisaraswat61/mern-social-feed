//jis bhi cloud service provider ka use  krna h vo yahn likhenge 

const ImageKit=require("@imagekit/nodejs")

const imagekit=new ImageKit({
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY //ye private key bahut jaruri h ye leak nhi honi chahiye agr ye leak hui to koi bhi tumhari image kit me kuch bhi upload ya delete kr skta h isliye ise .env file me rkhete h or share nhi krte github pr
})

async function uploadFile(buffer) {
    const result=await imagekit.files.upload({
        file:buffer.toString("base64"),//yahn jo buffer h use str me conevrt krke pass krenge to hi file aayegi
        fileName:"image.jpg"
    })
    return result;
}

// yahn hum file ko upload kr rhe h imagekit pr or uska result return kra rhe h imagekit 
// ka  ab ise import krenge app.js me 

module.exports=uploadFile