import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type : String,
        required: [true, 'Please Enter a Product Name.'],
        trim: true
    },
    description: {
        type : String,
        required: [true, 'Please Enter a Product Description.'],
        trim: true
    },
    price: {
        type : Number,
        required: [true, 'Please Enter a Product Price.'],
        maxLength: [true, 'Price can not exceed 7 digits.']
    },
    rating: {
        type: Number,
        default: 0
    },
    images: [{
        public_id: {
            type: String,
            required: true
        },
        url : {
            type: String,
            required: true
        }
    }],
    category: {
        type: String,
        required: [true, 'Please enter product category.'],
    },
    stock: {
        type: Number,
        required: [true, 'Please enter product stock.'],
        maxLength: [5,'stock can not exceed more than 5 digits.'],
        default: 1
    },
    numOfReview: {
        type: Number,
        default: 0
    },
    reviews: [{
        user: {
            type: mongoose.Schema.ObjectId,
            ref: "User",
            required: true,
        },
        name: {
            type: String,
            required: true
        },
        rating: {
            type: Number,
            required: true,
        },
        comment: {
            type: String,
            required: true
        }
    }],
    user: {
        type: mongoose.Schema.ObjectId,
        ref: "User",
        required: true
    },
    createdAt:{
        type: Date,
        default: Date.now
    }
})

export default mongoose.model("Product", productSchema);