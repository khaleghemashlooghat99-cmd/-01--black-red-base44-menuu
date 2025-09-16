import React from "react";
import { Link } from "react-router-dom";
//import { createPageUrl } from "@/utils";
import { Pizza, Coffee, Beef, IceCream, Cookie, Salad } from "lucide-react";
import { motion } from "framer-motion";

const categories = [
  {
    name: "Pizza",
    icon: Pizza,
    color: "from-red-600 to-red-800",
    bgColor: "bg-gray-800",
    textColor: "text-red-400",
    category: "pizza",
    description: "Wood-fired artisan pizzas"
  },
  {
    name: "Coffee",
    icon: Coffee,
    color: "from-red-600 to-red-800",
    bgColor: "bg-gray-800",
    textColor: "text-red-400",
    category: "coffee",
    description: "Premium coffee blends"
  },
  {
    name: "Burgers",
    icon: Beef,
    color: "from-red-600 to-red-800",
    bgColor: "bg-gray-800",
    textColor: "text-red-400",
    category: "burgers",
    description: "Gourmet burger creations"
  },
  {
    name: "Milkshakes",
    icon: IceCream,
    color: "from-red-600 to-red-800",
    bgColor: "bg-gray-800",
    textColor: "text-red-400",
    category: "milkshakes",
    description: "Creamy delicious shakes"
  },
  {
    name: "Desserts",
    icon: Cookie,
    color: "from-red-600 to-red-800",
    bgColor: "bg-gray-800",
    textColor: "text-red-400",
    category: "desserts",
    description: "Sweet treats & pastries"
  },
  {
    name: "Salads",
    icon: Salad,
    color: "from-red-600 to-red-800",
    bgColor: "bg-gray-800",
    textColor: "text-red-400",
    category: "salads",
    description: "Fresh & healthy options"
  }
];

export default function Menu() {
  return (
    <div className="pb-8">
      {/* Hero Banner */}
      <div className="relative h-48 bg-gradient-to-r from-gray-900 via-black to-red-900 overflow-hidden">
        <div className="absolute inset-0 bg-black/40" />
        <img 
          src="https://images.unsplash.com/photo-1511920183276-542a273b353f?w=800&q=80" 
          alt="Cafe interior" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-40"
        />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div className="text-white">
            <h2 className="text-2xl font-bold mb-2">Welcome to Cafe Delight</h2>
            <p className="text-gray-300 text-sm">Discover our delicious menu crafted with love</p>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="px-4 py-6">
        <h3 className="text-xl font-bold text-gray-100 mb-6 text-center">
          Browse Our Menu
        </h3>
        
        <div className="grid grid-cols-2 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={createPageUrl(`Category?category=${category.category}`)}>
                <div className={`${category.bgColor} rounded-xl p-4 border border-gray-700 shadow-lg shadow-black/20 hover:border-red-600 transition-all duration-300 transform hover:scale-105`}>
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center mb-3 mx-auto`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className={`font-semibold ${category.textColor} text-center mb-1`}>
                    {category.name}
                  </h4>
                  <p className="text-xs text-gray-400 text-center leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Special Offers Banner */}
      <div className="mx-4 mt-6 bg-gray-800 rounded-xl p-4 border border-red-800/50">
        <div className="text-center">
          <h4 className="font-bold text-red-400 mb-1">Today's Special</h4>
          <p className="text-sm text-gray-300 mb-2">Buy any coffee + get 20% off on desserts</p>
          <div className="inline-block bg-red-700 text-white px-3 py-1 rounded-full text-xs font-medium">
            Limited Time Offer
          </div>
        </div>
      </div>
    </div>
  );
}