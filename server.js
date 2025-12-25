const express=require("express")
const db= require("./config/db")
const user=require("./model/storeuser")
const U_router=require("./Route/storeRoute")

const app= express()

app.use(express.json())
app.use("/user",U_router)

app.listen(5353,()=>{
    console.log("Server Listen");
})