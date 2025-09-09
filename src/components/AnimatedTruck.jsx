import React from "react";
import { motion } from "framer-motion";
import truckImage from "../assets/truck.png";

export default function AnimatedTruck() {
  return (
    <div className="relative">
      <motion.img
        src={truckImage}
        alt="TroposX delivery truck"
        className="h-40 sm:h-48 lg:h-56 object-contain drop-shadow-2xl"
        initial={{ x: -100, opacity: 0, scale: 0.8 }}
        animate={{ x: 0, opacity: 1, scale: 1 }}
        transition={{ 
          duration: 1.2, 
          ease: "easeOut",
          type: "spring",
          stiffness: 100
        }}
        loading="lazy"
        onError={(e) => {
          console.error("Failed to load truck image:", e);
          e.target.src = "https://via.placeholder.com/300x200/3B82F6/FFFFFF?text=TroposX+Truck";
        }}
      />
      
      {/* Animated Road Lines */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-slate-300 to-transparent opacity-30"></div>
      <motion.div
        className="absolute bottom-1 left-0 w-8 h-0.5 bg-blue-500"
        animate={{ x: [0, 200, 0] }}
        transition={{ 
          duration: 3, 
          repeat: Infinity, 
          ease: "linear" 
        }}
      />
    </div>
  );
}
