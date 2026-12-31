import headphonesImage from "../Images/Headphones-unsplash.jpg";
import televisionImage from "../Images/Television-unsplash.jpg";
import sneakersImage from "../Images/sneakers-unsplash.jpg";
import hoodieImage from "../Images/hoodie-unsplash.jpg";

export const categories = [
  { id: "c1", name: "All"},
  { id: "c2", name: "Electronics"},
  { id: "c3", name: "Fashion"},
  { id: "c4", name: "Home & Office"}
];


export const vendors = [
  {
    id: "v1",
    name: "Tech Haven",
    category: "Electronics",
    rating: 4.8,
    image: "/images/vendors/tech-haven.jpg",
    description: "Premium gadgets and electronics.",
    products: [
      { id: "p1", name: "Wireless Noise-Cancelling Headphones", price: 150000, image: headphonesImage, description: "Industry leading noise cancellation." },
      { id: "p2", name: "4K Ultra HD Smart TV", price: 450000, image: televisionImage, description: "55-inch smart display with HDR." }
    ]
  },
  {
    id: "v2",
    name: "Urban Kicks",
    category: "Fashion",
    rating: 4.5,
    image: "/images/vendors/urban-kicks.jpg",
    description: "Latest sneakers and streetwear.",
    products: [
      { id: "p3", name: "Classic High-Top Sneakers", price: 45000, image: sneakersImage, description: "Durable and stylish everyday wear." },
      { id: "p4", name: "Graphic Cotton Hoodie", price: 25000, image: hoodieImage, description: "100% organic cotton, oversized fit." }
    ]
  }
];

export const mockOrderHistory = [
  {
    orderId: "ORD-10928",
    date: "2026-10-25T10:00:00Z",
    vendorNames: ["Tech Haven"],
    status: "Delivered",
    items: [ { name: "Wireless Noise-Cancelling Headphones", quantity: 1, price: 150000 } ],
    subtotal: 150000,
    shippingFee: 2500,
    total: 152500,
    deliveryAddress: "123 Dev Avenue, Lagos"
  }
];



