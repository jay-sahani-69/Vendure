import React from 'react'
import Footer from '../components/Footer'
import '../pageStyles/Home.css'
import Navbar from '../components/Navbar'
import ImageSlider from '../components/ImageSlider'
import Product from '../components/Product.jsx'
import PageTitle from '../components/PageTitle.jsx'

const products = [
    {
        "_id": "686e36562abb35a4ca958ebb",
        "name": "Wireless Earbuds",
        "description": "True wireless earbuds with premium sound quality and touch controls.",
        "price": 1899,
        "rating": 4.5,
        "images": [
            {
                "public_id": "earbuds1",
                "url": "/images/wirelessEarbuds.jpg",
                "_id": "686e36562abb35a4ca958ebc"
            }
        ],
        "category": "Electronics",
        "stock": 75,
        "numOfReview": 12,
        "user": "686cf5ca8ffcafcb2cc76ba1",
        "reviews": [
            {
                "user": "686df86168cbb34be7df767c",
                "name": "Priya Sharma",
                "rating": 5,
                "comment": "Amazing sound quality and battery life!",
                "_id": "686e375f7ebfcbe7be985fb6"
            },
            {
                "user": "686df86168cbb34be7df767d",
                "name": "Rajesh Kumar",
                "rating": 4,
                "comment": "Good product but could be better for calls.",
                "_id": "686e375f7ebfcbe7be985fb7"
            }
        ],
        "createdAt": "2025-07-09T09:28:54.339Z",
        "__v": 2
    },
    {
        "_id": "686e36562abb35a4ca958ebd",
        "name": "Gaming Monitor",
        "description": "27-inch 144Hz gaming monitor with FreeSync technology.",
        "price": 18999,
        "rating": 4.2,
        "images": [
            {
                "public_id": "monitor1",
                "url": "/images/gamingMonitor.webp",
                "_id": "686e36562abb35a4ca958ebe"
            }
        ],
        "category": "Electronics",
        "stock": 25,
        "numOfReview": 8,
        "user": "686cf5ca8ffcafcb2cc76ba1",
        "reviews": [
            {
                "user": "686df86168cbb34be7df767e",
                "name": "Arjun Singh",
                "rating": 4,
                "comment": "Great for gaming, colors are vibrant.",
                "_id": "686e375f7ebfcbe7be985fb8"
            },
            {
                "user": "686df86168cbb34be7df767f",
                "name": "Sneha Patel",
                "rating": 5,
                "comment": "Perfect for my work setup!",
                "_id": "686e375f7ebfcbe7be985fb9"
            }
        ],
        "createdAt": "2025-07-09T09:28:54.341Z",
        "__v": 1
    },
    {
        "_id": "686e36562abb35a4ca958ebf",
        "name": "Portable SSD",
        "description": "1TB external SSD with USB-C connectivity and fast data transfer.",
        "price": 8499,
        "rating": 4.8,
        "images": [
            {
                "public_id": "ssd1",
                "url": "/images/portableSSD.jpg",
                "_id": "686e36562abb35a4ca958ec0"
            }
        ],
        "category": "Electronics",
        "stock": 60,
        "numOfReview": 15,
        "user": "686cf5ca8ffcafcb2cc76ba1",
        "reviews": [
            {
                "user": "686df86168cbb34be7df767g",
                "name": "Vikash Gupta",
                "rating": 5,
                "comment": "Super fast transfer speeds, excellent build quality.",
                "_id": "686e375f7ebfcbe7be985fba"
            },
            {
                "user": "686df86168cbb34be7df767h",
                "name": "Anita Desai",
                "rating": 5,
                "comment": "Perfect for backing up my work files.",
                "_id": "686e375f7ebfcbe7be985fbb"
            },
            {
                "user": "686df86168cbb34be7df767i",
                "name": "Rohit Mehta",
                "rating": 4,
                "comment": "Good product, slightly expensive but worth it.",
                "_id": "686e375f7ebfcbe7be985fbc"
            }
        ],
        "createdAt": "2025-07-09T09:28:54.343Z",
        "__v": 4
    },
    {
        "_id": "686e36562abb35a4ca958eb3",
        "name": "Wireless Mouse",
        "description": "Smooth and responsive wireless mouse with ergonomic design.",
        "price": 499,
        "rating": 4,
        "images": [
            {
                "public_id": "mouse1",
                "url": "/images/wirelessMouse.jpg",
                "_id": "686e36562abb35a4ca958eb4"
            }
        ],
        "category": "Electronics",
        "stock": 100,
        "numOfReview": 1,
        "user": "686cf5ca8ffcafcb2cc76ba1",
        "reviews": [
            {
                "user": "686df86168cbb34be7df767b",
                "name": "Om prakash",
                "rating": 4,
                "comment": "Wonderful Product. Value for money.",
                "_id": "686e375f7ebfcbe7be985fb5"
            }
        ],
        "createdAt": "2025-07-09T09:28:54.331Z",
        "__v": 3
    },
    {
        "_id": "686e36562abb35a4ca958eb5",
        "name": "Mechanical Keyboard",
        "description": "RGB mechanical keyboard with blue switches.",
        "price": 2499,
        "rating": 0,
        "images": [
            {
                "public_id": "keyboard1",
                "url": "/images/mechanicalKeyboard.jpg",
                "_id": "686e36562abb35a4ca958eb6"
            }
        ],
        "category": "Electronics",
        "stock": 50,
        "numOfReview": 0,
        "user": "686cf5ca8ffcafcb2cc76ba1",
        "reviews": [],
        "createdAt": "2025-07-09T09:28:54.333Z",
        "__v": 0
    },
    {
        "_id": "686e36562abb35a4ca958eb9",
        "name": "Noise Cancelling Headphones",
        "description": "Wireless headphones with active noise cancellation.",
        "price": 5999,
        "rating": 0,
        "images": [
            {
                "public_id": "headphones1",
                "url": "/images/noiseCancellingHeadphones.jpg",
                "_id": "686e36562abb35a4ca958eba"
            }
        ],
        "category": "Electronics",
        "stock": 30,
        "numOfReview": 0,
        "user": "686cf5ca8ffcafcb2cc76ba1",
        "reviews": [],
        "createdAt": "2025-07-09T09:28:54.337Z",
        "__v": 0
    }
]

function Home() {
  return (
    <>
    <Navbar />
    <PageTitle title="VENDURE - Home" />
    <ImageSlider />
    <div className="home-container">
      <h2 className="home-heading">
        Trending Now
      </h2>
      <div className="home-product-container">
      {products.map((product) => (<Product product={product} />))}
      </div>
    </div>
    <Footer />
    </>
  )
}

export default Home