import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Coffee, Instagram, Youtube, Facebook } from "lucide-react";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-gray-200">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur-sm border-b border-gray-800 shadow-lg shadow-red-900/10">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-r from-red-600 to-red-800 rounded-full flex items-center justify-center">
                  <Coffee className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-gray-100">Cafe Delight</h1>
                  <p className="text-xs text-gray-400">Authentic flavors</p>
                </div>
              </div>
            </div>
            
            {/* Social Media Links */}
            <div className="flex items-center gap-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-800 text-gray-400 hover:text-red-400 hover:bg-gray-700 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-800 text-gray-400 hover:text-red-400 hover:bg-gray-700 transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-800 text-gray-400 hover:text-red-400 hover:bg-gray-700 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto">
        {children}
      </main>

      {/* Footer */}
      <footer className="mt-12 py-8 bg-black text-gray-400">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-3 text-red-400">
            <Coffee className="w-5 h-5" />
            <span className="font-semibold">Cafe Delight</span>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            Serving the finest coffee and delicious meals since 2020
          </p>
          <div className="flex justify-center gap-4">
            <a href="https://instagram.com" className="text-gray-400 hover:text-red-400 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://youtube.com" className="text-gray-400 hover:text-red-400 transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
            <a href="https://facebook.com" className="text-gray-400 hover:text-red-400 transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}