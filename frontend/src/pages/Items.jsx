import React, { useState, useEffect } from "react";
import api from "../api";

// Import product images
import bagImg from "../assets/bag.jpg";
import shoesImg from "../assets/shoes.jpg";
import watchImg from "../assets/watch.jpg";

// Map item names to images
const imageMap = {
  bag: bagImg,
  shoes: shoesImg,
  watch: watchImg,
};

export default function Items() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({ search: "", category: "", min: "", max: "" });

  const fetchItems = async () => {
    const { data } = await api.get("/items", { params: filters });
    setItems(data);
  };

  const addToCart = async (id) => {
    try {
      await api.post("/cart/add", { itemId: id, quantity: 1 });
      alert("Added to cart!");
    } catch {
      alert("Login required to add items.");
    }
  };

  useEffect(() => {
    fetchItems();
  }, [filters]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-8">Available Items</h2>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-8 justify-center">
        <input
          type="text"
          placeholder="Search..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          className="p-2 border rounded-md flex-1 min-w-[200px]"
        />
        <input
          type="number"
          placeholder="Min Price"
          value={filters.min}
          onChange={(e) => setFilters({ ...filters, min: e.target.value })}
          className="p-2 border rounded-md w-28"
        />
        <input
          type="number"
          placeholder="Max Price"
          value={filters.max}
          onChange={(e) => setFilters({ ...filters, max: e.target.value })}
          className="p-2 border rounded-md w-28"
        />
      </div>

      {/* Items grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item) => {
          // Determine image based on item name (fallback to placeholder)
          const itemImage = imageMap[item.name.toLowerCase()] || "https://via.placeholder.com/300";

          return (
            <div
              key={item._id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow flex flex-col"
            >
              {/* Product image */}
              <div className="h-48 w-full overflow-hidden">
                <img
                  src={itemImage}
                  alt={item.name}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Product details */}
              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-sm text-gray-500">{item.category}</p>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-blue-600 font-bold text-lg">₹{item.price}</span>
                  <button
                    onClick={() => addToCart(item._id)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
