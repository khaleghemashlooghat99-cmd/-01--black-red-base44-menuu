import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { MenuItem } from "@/entities/MenuItem";
import { Star, Clock, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function Category() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryName, setCategoryName] = useState("");

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get("category");
    
    if (category) {
      setCategoryName(category.charAt(0).toUpperCase() + category.slice(1));
      loadMenuItems(category);
    }
  }, []);

  const loadMenuItems = async (category) => {
    setLoading(true);
    try {
      const items = await MenuItem.filter({ category }, "-created_date");
      setMenuItems(items);
    } catch (error) {
      console.error("Error loading menu items:", error);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="p-4">
        <div className="space-y-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 shadow-sm animate-pulse">
              <div className="flex gap-4">
                <div className="w-20 h-20 bg-gray-700 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-700 rounded w-3/4" />
                  <div className="h-3 bg-gray-700 rounded w-full" />
                  <div className="h-4 bg-gray-700 rounded w-1/4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      {/* Category Header */}
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-gray-100 mb-2">{categoryName}</h2>
        <p className="text-gray-400 text-sm">
          {menuItems.length} delicious options to choose from
        </p>
      </div>

      {/* Menu Items */}
      <div className="space-y-4">
        {menuItems.length > 0 ? (
          menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-800 rounded-xl shadow-lg shadow-black/20 border border-gray-700 overflow-hidden hover:border-red-600 transition-colors duration-300"
            >
              <div className="p-4">
                <div className="flex gap-4">
                  {/* Item Image */}
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-700 flex-shrink-0">
                    {item.image_url ? (
                      <img 
                        src={item.image_url} 
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                        <span className="text-gray-500 text-xs">No Image</span>
                      </div>
                    )}
                  </div>

                  {/* Item Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-gray-100 text-sm leading-tight">
                        {item.name}
                        {item.is_popular && (
                          <Star className="w-3 h-3 text-red-500 inline ml-1 fill-current" />
                        )}
                      </h3>
                      <div className="text-right ml-2">
                        <span className="text-lg font-bold text-red-500">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                    </div>
                    
                    {item.description && (
                      <p className="text-gray-400 text-xs leading-relaxed mb-2 line-clamp-2">
                        {item.description}
                      </p>
                    )}

                    {item.ingredients && item.ingredients.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-2">
                        {item.ingredients.slice(0, 3).map((ingredient, idx) => (
                          <span 
                            key={idx}
                            className="bg-gray-700 text-gray-300 px-2 py-1 rounded-full text-xs"
                          >
                            {ingredient}
                          </span>
                        ))}
                        {item.ingredients.length > 3 && (
                          <span className="text-gray-500 text-xs px-1 py-1">
                            +{item.ingredients.length - 3} more
                          </span>
                        )}
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span className="text-xs">10-15 min</span>
                      </div>
                      
                      <button className="bg-red-700 hover:bg-red-800 text-white px-3 py-1 rounded-full text-xs font-medium transition-colors duration-200">
                        Add to Order
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-800 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-gray-400 text-2xl">🍽️</span>
            </div>
            <h3 className="text-lg font-medium text-gray-100 mb-2">No items found</h3>
            <p className="text-gray-400 text-sm">
              We're working on adding delicious {categoryName.toLowerCase()} to our menu!
            </p>
          </div>
        )}
      </div>

      {/* Small Floating Back Button */}
      <Link 
        to={createPageUrl("Menu")}
        className="fixed bottom-6 left-6 p-3 rounded-full bg-red-700 text-white hover:bg-red-800 transition-all duration-200 transform hover:scale-110 shadow-lg shadow-red-900/30 z-40"
      >
        <ArrowLeft className="w-5 h-5" />
      </Link>
    </div>
  );
}