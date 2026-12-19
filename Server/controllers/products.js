import Product from "../models/product.js"


/* here we fetching all our products */
const getProducts = async (req,res)=>{
     
     const products = await Product.find()   /// SELECT * from products
     const total = products.length
     if(total == 0){
              res.json({
                     error: "No Products Found!"
              })
     } 
     else {
            res.json(products)
     }

}

export {
    getProducts
}


