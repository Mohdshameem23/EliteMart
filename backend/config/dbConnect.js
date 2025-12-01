const mongoose=require('mongoose');
const dbConnect=()=>{
    // console.log(process.env.BASE_URI)
    mongoose.connect(process.env.BASE_URI).then(()=>{
        console.log("Db connected sucessfully");
    }).catch((err)=>{
        console.log(err);
    })
}
module.exports=dbConnect;