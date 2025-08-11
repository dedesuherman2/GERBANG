import { useState } from "react";
import { Link, useLocation } from "wouter";

const navigationItems = [
  { id: "dashboard", icon: "home", label: "Dashboard", path: "/" },
  { id: "content", icon: "play-circle", label: "Content", path: "/content" },
  { id: "list", icon: "list", label: "List", path: "/list" },
  { id: "merchandiser", icon: "store", label: "Merchandiser", path: "/merchandiser" },
  { id: "tentang", icon: "info-circle", label: "Tentang", path: "/tentang" },
];

export default function Navigation() {
  const [location] = useLocation();

  const getIconClass = (icon: string) => {
    switch (icon) {
      case "home": return "fas fa-home";
      case "play-circle": return "fas fa-play-circle";
      case "list": return "fas fa-list";
      case "store": return "fas fa-store";
      case "info-circle": return "fas fa-info-circle";
      default: return "fas fa-circle";
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-ga-gray border-t border-gray-800 z-50">
      <div className="flex justify-around py-2">
        {navigationItems.map((item) => {
          const isActive = location === item.path;
          return (
            <Link key={item.id} href={item.path}>
              <button 
                className={`flex flex-col items-center py-2 px-3 transition-colors ${
                  isActive ? "text-ga-red" : "text-gray-400 hover:text-gray-300"
                }`}
                data-testid={`nav-${item.id}`}
              >
                <i className={`${getIconClass(item.icon)} text-lg mb-1`}></i>
                <span className="text-xs">{item.label}</span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
