const mongoose=require("mongoose")

const postSchema=new mongoose.Schema({

  image: {
    type: String,
    required: true,
  },
  caption: {
    type: String,
    required: true,
  },
});
//jo post h uska schema h ye ki kese or konsa dt dtore hoga 


const postModel=mongoose.model("post",postSchema)  //yahn post ek collection ka naam h db me jisme post ka dt store hoga 


module.exports = postModel;