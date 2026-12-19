import express from "express"

const productR = express.Router()


/*get all */
productR.get("/", (req,res) => {
    res.json("This is product Get/Fetch Method")
})


export default productR