const mongoose=require("mongoose")
let book=mongoose.Schema({
    BookName:{
        type:"String"
    },
    BookAuthor:{
        type:"String"
    }
})

const storeuser=mongoose.model("book",book)

module.exports=storeuser