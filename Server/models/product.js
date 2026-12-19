import { Schema, model } from 'mongoose'

const productModel = new Schema({

    title: {
        type: String,
        required: true,
    },
    features: {
        type: String,
        required: true,
    },
    brand: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    rating: {
        type: Number,
        default: 1,
    },
    images: {
        type: [String],
        default: "",
    },
    stock: {
        type: Number,
        default: 0,
    },
    onSale: {
        type: Boolean,
        default: true,
    },
    discount: {
        type: Number,
        default: 0,
    },
    reviews: [],
    warranty: {
        type: String,
        default: "1 Year warranty",
    },
    dimension: {
        width: {
            type: Number,
            default: 0,
        },
        height: {
            type: Number,
            default: 0,
        },
        weight: {
            type: Number,
            default: 0,
        }
    },
    colors: {},
    sizes: {}
}, {timestamps:true})


const Product = model("product", productModel)

export default Product