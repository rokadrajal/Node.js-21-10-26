import { Route, Routes } from "react-router-dom"
import Header from "./components/Header";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import Cardlayout from "./pages/Cardlayout";
import Catalog from "./pages/Catalog";
import Sale from "./pages/Sale";
import Blog from "./pages/Blog";
import AboutUs from "./pages/AboutUs";
import Account from "./pages/Account";
import Footer from "./components/Footer";
import Addproduct from "./Admin/pages/Addproduct";
import ProductDetail from "./pages/ProductDetail";



function App() {



  const products = {
    "clothing-and-accessories": [
      { id: 1, title: "Men Quarter Zip Fleece Jacket", price: 40, image: "/images/categories/category1.png" },
      { id: 2, title: "Cotton Casual Shirt", price: 25, image: "/images/categories/category1.png" },
      { id: 3, title: "Slim Fit Denim Jeans", price: 45, image: "/images/categories/category1.png" },
      { id: 4, title: "Leather Belt Classic", price: 18, image: "/images/categories/category1.png" },
      { id: 5, title: "Wool Winter Cap", price: 14, image: "/images/categories/category1.png" },
      { id: 6, title: "Sports Running Shoes", price: 75, image: "/images/categories/category1.png" },
      { id: 7, title: "Canvas Backpack", price: 32, image: "/images/categories/category1.png" },
      { id: 8, title: "Aviator Sunglasses", price: 22, image: "/images/categories/category1.png" },
      { id: 9, title: "Warm Scarf", price: 12, image: "/images/categories/category1.png" },
      { id: 10, title: "Leather Gloves", price: 20, image: "/images/categories/category1.png" },
    ],

    "computers-and-printers": [
      { id: 11, title: "Laser Printer X200", price: 199, image: "/images/categories/category3.png" },
      { id: 12, title: "Wireless Mouse", price: 15, image: "/images/categories/category3.png" },
      { id: 13, title: "Mechanical Keyboard", price: 59, image: "/images/categories/category3.png" },
      { id: 14, title: "27 Inch LED Monitor", price: 179, image: "/images/categories/category3.png" },
      { id: 15, title: "USB-C Docking Station", price: 85, image: "/images/categories/category3.png" },
      { id: 16, title: "Laptop Cooling Pad", price: 28, image: "/images/categories/category3.png" },
      { id: 17, title: "HD Webcam 1080p", price: 42, image: "/images/categories/category3.png" },
      { id: 18, title: "Ink Cartridge Pack", price: 36, image: "/images/categories/category3.png" },
      { id: 19, title: "External Hard Drive 1TB", price: 64, image: "/images/categories/category3.png" },
      { id: 20, title: "Wi-Fi Router AC1200", price: 49, image: "/images/categories/category3.png" },
    ],

    "food-and-gift-baskets": [
      { id: 21, title: "Golden State Fruit Gift Box", price: 59, image: "/images/bestsellers/bestsale5.png" },
      { id: 22, title: "Gourmet Chocolate Basket", price: 45, image: "/images/bestsellers/bestsale5.png" },
      { id: 23, title: "Douwe Egberts Excellent Coffee", price: 12, image: "/images/bestsellers/bestsale5.png" },
      { id: 24, title: "Assorted Nuts Gift Tin", price: 28, image: "/images/bestsellers/bestsale5.png" },
      { id: 25, title: "Cheese and Cracker Set", price: 38, image: "/images/bestsellers/bestsale5.png" },
      { id: 26, title: "Tea Lovers Sampler", price: 24, image: "/images/bestsellers/bestsale5.png" },
      { id: 27, title: "Dried Fruit Platter", price: 32, image: "/images/bestsellers/bestsale5.png" },
      { id: 28, title: "Gourmet Popcorn Tower", price: 27, image: "/images/bestsellers/bestsale5.png" },
      { id: 29, title: "Honey and Jam Duo", price: 19, image: "/images/bestsellers/bestsale5.png" },
    ],

    "furniture": [
      { id: 30, title: "Wooden Side Table", price: 89, image: "/images/collection/collection2.png" },
      { id: 31, title: "Modern Armchair", price: 299, image: "/images/collection/collection2.png" },
      { id: 32, title: "Oak Coffee Table", price: 149, image: "/images/collection/collection2.png" },
      { id: 33, title: "Floating Wall Shelf", price: 35, image: "/images/collection/collection2.png" },
      { id: 34, title: "Dining Chair Set of 2", price: 120, image: "/images/collection/collection2.png" },
      { id: 35, title: "Bookcase 5 Tier", price: 110, image: "/images/collection/collection2.png" },
      { id: 36, title: "TV Stand Cabinet", price: 175, image: "/images/collection/collection2.png" },
      { id: 37, title: "Office Desk Compact", price: 135, image: "/images/collection/collection2.png" },
      { id: 38, title: "Storage Ottoman", price: 55, image: "/images/collection/collection2.png" },
      { id: 39, title: "Bar Stool Metal", price: 48, image: "/images/collection/collection2.png" },
    ],

    "gift-cards-and-tickets": [
      { id: 40, title: "Gift Card $25", price: 25, image: "/images/categories/category4.png" },
      { id: 41, title: "Gift Card $50", price: 50, image: "/images/categories/category4.png" },
      { id: 42, title: "Gift Card $100", price: 100, image: "/images/categories/category4.png" },
      { id: 43, title: "Movie Ticket Voucher", price: 15, image: "/images/categories/category4.png" },
      { id: 44, title: "Concert Ticket Voucher", price: 80, image: "/images/categories/category4.png" },
      { id: 45, title: "Restaurant Dining Card", price: 60, image: "/images/categories/category4.png" },
      { id: 46, title: "Spa Day Voucher", price: 90, image: "/images/categories/category4.png" },
      { id: 47, title: "Bookstore Gift Card", price: 30, image: "/images/categories/category4.png" },
      { id: 48, title: "Theme Park Pass", price: 70, image: "/images/categories/category4.png" },
      { id: 49, title: "Streaming Subscription Card", price: 20, image: "/images/categories/category4.png" },
    ],

    "goods-for-children": [
      { id: 50, title: "Baby Bodysuit 3Pcs Set", price: 40, image: "/images/deals/deal1.png" },
      { id: 51, title: "Wooden Building Blocks", price: 22, image: "/images/deals/deal1.png" },
      { id: 52, title: "Kids Backpack", price: 26, image: "/images/deals/deal1.png" },
      { id: 53, title: "Soft Plush Teddy Bear", price: 18, image: "/images/deals/deal1.png" },
      { id: 54, title: "Toddler Sneakers", price: 30, image: "/images/deals/deal1.png" },
      { id: 55, title: "Picture Book Set", price: 16, image: "/images/deals/deal1.png" },
      { id: 56, title: "Kids Rain Jacket", price: 28, image: "/images/deals/deal1.png" },
      { id: 57, title: "Puzzle 100 Pieces", price: 12, image: "/images/deals/deal1.png" },
      { id: 58, title: "Baby Bottle Set", price: 20, image: "/images/deals/deal1.png" },
      { id: 59, title: "Art and Craft Kit", price: 24, image: "/images/deals/deal1.png" },
    ],

    "health-and-beauty": [
      { id: 60, title: "Baby Bee Starter Kit", price: 22, image: "/images/gifts/gift1.png" },
      { id: 61, title: "Makeup Brush Set", price: 29, image: "/images/gifts/gift1.png" },
      { id: 62, title: "Face Moisturizer", price: 18, image: "/images/gifts/gift1.png" },
      { id: 63, title: "Natural Shampoo", price: 14, image: "/images/gifts/gift1.png" },
      { id: 64, title: "Vitamin C Serum", price: 26, image: "/images/gifts/gift1.png" },
      { id: 65, title: "Electric Toothbrush", price: 45, image: "/images/gifts/gift1.png" },
      { id: 66, title: "Lip Balm Trio", price: 9, image: "/images/gifts/gift1.png" },
      { id: 67, title: "Body Lotion 500ml", price: 16, image: "/images/gifts/gift1.png" },
      { id: 68, title: "Hair Dryer Pro", price: 54, image: "/images/gifts/gift1.png" },
    ],

    "home-and-decor": [
      { id: 69, title: "Nesting Mixing Bowl Set", price: 14, image: "/images/categories/category2.png" },
      { id: 70, title: "Ceramic Table Vase", price: 24, image: "/images/categories/category2.png" },
      { id: 71, title: "Scented Candle Trio", price: 21, image: "/images/categories/category2.png" },
      { id: 72, title: "Wall Clock Minimal", price: 33, image: "/images/categories/category2.png" },
      { id: 73, title: "Cotton Throw Blanket", price: 38, image: "/images/categories/category2.png" },
      { id: 74, title: "Decorative Cushion Cover", price: 13, image: "/images/categories/category2.png" },
      { id: 75, title: "Framed Wall Art", price: 46, image: "/images/categories/category2.png" },
      { id: 76, title: "LED Table Lamp", price: 31, image: "/images/categories/category2.png" },
      { id: 77, title: "Woven Storage Basket", price: 27, image: "/images/categories/category2.png" },
      { id: 78, title: "Round Wall Mirror", price: 52, image: "/images/categories/category2.png" },
    ],

    "jewelry": [
      { id: 79, title: "Gold Necklace", price: 120, image: "/images/categories/category5.png" },
      { id: 80, title: "Silver Bracelet", price: 45, image: "/images/categories/category5.png" },
      { id: 81, title: "Diamond Ring", price: 250, image: "/images/categories/category5.png" },
      { id: 82, title: "Pearl Earrings", price: 35, image: "/images/categories/category5.png" },
      { id: 83, title: "Gold Chain", price: 150, image: "/images/categories/category5.png" },
      { id: 84, title: "Fashion Ring", price: 28, image: "/images/categories/category5.png" },
      { id: 85, title: "Charm Bracelet", price: 40, image: "/images/categories/category5.png" },
      { id: 86, title: "Pendant Necklace", price: 55, image: "/images/categories/category5.png" },
      { id: 87, title: "Stud Earrings", price: 20, image: "/images/categories/category5.png" },
      { id: 88, title: "Jewelry Gift Set", price: 65, image: "/images/categories/category5.png" },
    ],

    "office-products": [
      { id: 89, title: "Office Notebook", price: 8, image: "/images/gifts/gift3.png" },
      { id: 90, title: "Ballpoint Pen Set", price: 12, image: "/images/gifts/gift3.png" },
      { id: 91, title: "Desk Organizer", price: 25, image: "/images/gifts/gift3.png" },
      { id: 92, title: "Stapler Machine", price: 10, image: "/images/gifts/gift3.png" },
      { id: 93, title: "Paper Ream A4", price: 15, image: "/images/gifts/gift3.png" },
      { id: 94, title: "File Folder Set", price: 18, image: "/images/gifts/gift3.png" },
      { id: 95, title: "Whiteboard Marker Set", price: 14, image: "/images/gifts/gift3.png" },
      { id: 96, title: "Desk Lamp", price: 32, image: "/images/gifts/gift3.png" },
      { id: 97, title: "Office Chair Cushion", price: 22, image: "/images/gifts/gift3.png" },
    ],

    "pet-supplies": [
      { id: 98, title: "Pet Food Bowl", price: 15, image: "/images/collection/collection1.png" },
      { id: 99, title: "Dog Chew Toy", price: 12, image: "/images/collection/collection1.png" },
      { id: 100, title: "Cat Scratching Post", price: 35, image: "/images/collection/collection1.png" },
      { id: 101, title: "Pet Sleeping Bed", price: 45, image: "/images/collection/collection1.png" },
      { id: 102, title: "Pet Collar", price: 10, image: "/images/collection/collection1.png" },
      { id: 103, title: "Pet Grooming Brush", price: 14, image: "/images/collection/collection1.png" },
      { id: 104, title: "Dog Leash", price: 18, image: "/images/collection/collection1.png" },
      { id: 105, title: "Pet Carrier Bag", price: 40, image: "/images/collection/collection1.png" },
      { id: 106, title: "Pet Shampoo", price: 16, image: "/images/collection/collection1.png" },
    ],

    "sale": [
      { id: 107, title: "Casual T-Shirt", price: 15, image: "/images/gifts/gift2.png" },
      { id: 108, title: "Wireless Headphones", price: 35, image: "/images/gifts/gift2.png" },
      { id: 109, title: "Travel Backpack", price: 28, image: "/images/gifts/gift2.png" },
      { id: 110, title: "Smart Watch", price: 65, image: "/images/gifts/gift2.png" },
      { id: 111, title: "Running Shoes", price: 42, image: "/images/gifts/gift2.png" },
      { id: 112, title: "Coffee Maker", price: 55, image: "/images/gifts/gift2.png" },
      { id: 113, title: "Table Lamp", price: 20, image: "/images/gifts/gift2.png" },
      { id: 114, title: "Sunglasses", price: 18, image: "/images/gifts/gift2.png" },
      { id: 115, title: "Travel Mug", price: 12, image: "/images/gifts/gift2.png" },
      { id: 116, title: "Bluetooth Speaker", price: 30, image: "/images/gifts/gift2.png" },
    ],

    "sport-and-fitness": [
      { id: 117, title: "Yoga Mat", price: 25, image: "/images/categories/category6.png" },
      { id: 118, title: "Dumbbell Set", price: 50, image: "/images/categories/category6.png" },
      { id: 119, title: "Skipping Rope", price: 10, image: "/images/categories/category6.png" },
      { id: 120, title: "Fitness Resistance Bands", price: 18, image: "/images/categories/category6.png" },
      { id: 121, title: "Sports Water Bottle", price: 14, image: "/images/categories/category6.png" },
      { id: 122, title: "Gym Gloves", price: 16, image: "/images/categories/category6.png" },
      { id: 123, title: "Football", price: 30, image: "/images/categories/category6.png" },
      { id: 124, title: "Basketball", price: 28, image: "/images/categories/category6.png" },
      { id: 125, title: "Fitness Tracker", price: 60, image: "/images/categories/category6.png" },
      { id: 126, title: "Exercise Bench", price: 110, image: "/images/categories/category6.png" },
    ],
  };

  const allProducts = Object.entries(products).flatMap(([category, list]) =>
    list.map((p) => ({ ...p, category }))
  );

  

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collections" element={<Collection />} />
        {/* <Route path="/catalog" element={<Catalog />} />
        <Route path="/sale" element={<Sale />} /> */}
        <Route path="/blog" element={<Blog />} />
        <Route path="/aboutUs" element={<AboutUs />} />
        <Route path="/account" element={<Account />} />
        <Route path="/catalog" element={<Catalog data={Object.values(products).flat()} />} />
        <Route path="/sale" element={<Sale data={products["sale"]} />} />
        <Route path="/admin" element={<Addproduct />} />
        <Route path="/products/:id" element={<ProductDetail products={allProducts} />} />


        <Route path="/collections/clothing-and-accessories" element={<Cardlayout title={"CLOTHING AND ACCESSORIES"} data={products["clothing-and-accessories"]} />} />
        <Route path="/collections/computers-and-printers" element={<Cardlayout title={"COMPUTERS AND PRINTERS"} data={products["computers-and-printers"]} />} />
        <Route path="/collections/food-and-gift-baskets" element={<Cardlayout title={"FOOD AND GIFT BASKETS"} data={products["food-and-gift-baskets"]} />} />
        <Route path="/collections/furniture" element={<Cardlayout title={"FURNITURE"} data={products["furniture"]} />} />
        <Route path="/collections/gift-cards-and-tickets" element={<Cardlayout title={"GIFT CARDS AND TICKETS"} data={products["gift-cards-and-tickets"]} />} />
        <Route path="/collections/goods-for-children" element={<Cardlayout title={"GOODS FOR CHILDREN"} data={products["goods-for-children"]} />} />
        <Route path="/collections/health-and-beauty" element={<Cardlayout title={"HEALTH AND BEAUTY "} data={products["health-and-beauty"]} />} />
        <Route path="/collections/home-and-decor" element={<Cardlayout title={"HOME AND DECOR"} data={products["home-and-decor"]} />} />
        <Route path="/collections/jewelry" element={<Cardlayout title={"JEWELRY"} data={products["jewelry"]} />} />
        <Route path="/collections/office-products" element={<Cardlayout title={"OFFICE PRODUCTS"} data={products["office-products"]} />} />
        <Route path="/collections/pet-supplies" element={<Cardlayout title={"PET SUPPLIES"} data={products["pet-supplies"]} />} />
        <Route path="/collections/sale" element={<Cardlayout title={"SALE"} data={products["sale"]} />} />
        <Route path="/collections/sport-and-fitness" element={<Cardlayout title={"SPORT AND FITNESS"} data={products["sport-and-fitness"]} />} />

        <Route path="/catalog/clothing-and-accessories" element={<Catalog title={"CLOTHING AND ACCESSORIES"} data={products["clothing-and-accessories"]} />} />
        <Route path="/catalog/computers-and-printers" element={<Catalog title={"COMPUTERS AND PRINTERS"} data={products["computers-and-printers"]} />} />
        <Route path="/catalog/food-and-gift-baskets" element={<Catalog title={"FOOD AND GIFT BASKETS"} data={products["food-and-gift-baskets"]} />} />
        <Route path="/catalog/furniture" element={<Catalog title={"FURNITURE"} data={products["furniture"]} />} />
        <Route path="/catalog/gift-cards-and-tickets" element={<Catalog title={"GIFT CARDS AND TICKETS"} data={products["gift-cards-and-tickets"]} />} />
        <Route path="/catalog/goods-for-children" element={<Catalog title={"GOODS FOR CHILDREN"} data={products["goods-for-children"]} />} />
        <Route path="/catalog/health-and-beauty" element={<Catalog title={"HEALTH AND BEAUTY "} data={products["health-and-beauty"]} />} />
        <Route path="/catalog/home-and-decor" element={<Catalog title={"HOME AND DECOR"} data={products["home-and-decor"]} />} />
        <Route path="/catalog/jewelry" element={<Catalog title={"JEWELRY"} data={products["jewelry"]} />} />
        <Route path="/catalog/office-products" element={<Catalog title={"OFFICE PRODUCTS"} data={products["office-products"]} />} />
        <Route path="/catalog/pet-supplies" element={<Catalog title={"PET SUPPLIES"} data={products["pet-supplies"]} />} />
        <Route path="/catalog/sale" element={<Catalog title={"SALE"} data={products["sale"]} />} />
        <Route path="/catalog/sport-and-fitness" element={<Catalog title={"SPORT AND FITNESS"} data={products["sport-and-fitness"]} />} />


        <Route path="/sale/clothing-and-accessories" element={<Sale title={"CLOTHING AND ACCESSORIES"} data={products["clothing-and-accessories"]} />} />
        <Route path="/sale/computers-and-printers" element={<Sale title={"COMPUTERS AND PRINTERS"} data={products["computers-and-printers"]} />} />
        <Route path="/sale/food-and-gift-baskets" element={<Sale title={"FOOD AND GIFT BASKETS"} data={products["food-and-gift-baskets"]} />} />
        <Route path="/sale/furniture" element={<Sale title={"FURNITURE"} data={products["furniture"]} />} />
        <Route path="/sale/gift-cards-and-tickets" element={<Sale title={"GIFT CARDS AND TICKETS"} data={products["gift-cards-and-tickets"]} />} />
        <Route path="/sale/goods-for-children" element={<Sale title={"GOODS FOR CHILDREN"} data={products["goods-for-children"]} />} />
        <Route path="/sale/health-and-beauty" element={<Sale title={"HEALTH AND BEAUTY "} data={products["health-and-beauty"]} />} />
        <Route path="/sale/home-and-decor" element={<Sale title={"HOME AND DECOR"} data={products["home-and-decor"]} />} />
        <Route path="/sale/jewelry" element={<Sale title={"JEWELRY"} data={products["jewelry"]} />} />
        <Route path="/sale/office-products" element={<Sale title={"OFFICE PRODUCTS"} data={products["office-products"]} />} />
        <Route path="/sale/pet-supplies" element={<Sale title={"PET SUPPLIES"} data={products["pet-supplies"]} />} />
        <Route path="/sale/sale" element={<Sale title={"SALE"} data={products["sale"]} />} />
        <Route path="/sale/sport-and-fitness" element={<Sale title={"SPORT AND FITNESS"} data={products["sport-and-fitness"]} />} />

        <Route path="/blog/clothing-and-accessories" element={<Blog title={"CLOTHING AND ACCESSORIES"} data={products["clothing-and-accessories"]} />} />
        <Route path="/blog/computers-and-printers" element={<Blog title={"COMPUTERS AND PRINTERS"} data={products["computers-and-printers"]} />} />
        <Route path="/blog/food-and-gift-baskets" element={<Blog title={"FOOD AND GIFT BASKETS"} data={products["food-and-gift-baskets"]} />} />
        <Route path="/blog/furniture" element={<Blog title={"FURNITURE"} data={products["furniture"]} />} />
        <Route path="/blog/gift-cards-and-tickets" element={<Blog title={"GIFT CARDS AND TICKETS"} data={products["gift-cards-and-tickets"]} />} />
        <Route path="/blog/goods-for-children" element={<Blog title={"GOODS FOR CHILDREN"} data={products["goods-for-children"]} />} />
        <Route path="/blog/health-and-beauty" element={<Blog title={"HEALTH AND BEAUTY "} data={products["health-and-beauty"]} />} />
        <Route path="/blog/home-and-decor" element={<Blog title={"HOME AND DECOR"} data={products["home-and-decor"]} />} />
        <Route path="/blog/jewelry" element={<Blog title={"JEWELRY"} data={products["jewelry"]} />} />
        <Route path="/blog/office-products" element={<Blog title={"OFFICE PRODUCTS"} data={products["office-products"]} />} />
        <Route path="/blog/pet-supplies" element={<Blog title={"PET SUPPLIES"} data={products["pet-supplies"]} />} />
        <Route path="/blog/sale" element={<Blog title={"SALE"} data={products["sale"]} />} />
        <Route path="/blog/sport-and-fitness" element={<Blog title={"SPORT AND FITNESS"} data={products["sport-and-fitness"]} />} />


      </Routes>
      <Footer />

    </>
  )
}

export default App
