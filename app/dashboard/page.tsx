"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";

export default function Dashboard() {
  const [sweets, setSweets] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const fetchSweets = async () => {
    const res = await api.get("/sweets"); 
    setSweets(res.data);
  };

  useEffect(() => {
    fetchSweets();
  }, []);

  // ✅ ADD or UPDATE
  const handleSubmit = async () => {
    if (!name || !price) return alert("Fill all fields");

    if (editingId) {
      // UPDATE
      await api.put(`/sweets/${editingId}`, { name, price });
      setEditingId(null);
    } else {
      // ADD
      await api.post("/sweets", { name, price });
    }

    setName("");
    setPrice("");
    fetchSweets();
  };

  // ✅ DELETE
  const handleDelete = async (id: string) => {
    await api.delete(`/sweets/${id}`);
    fetchSweets();
  };

  // ✅ EDIT (fill form)
  const handleEdit = (sweet: any) => {
    setEditingId(sweet._id);
    setName(sweet.name);
    setPrice(sweet.price);
  };

  return (
    <div className="p-6 max-w-xl mx-auto text-white">
      <h1 className="text-2xl font-bold mb-4 text-center">
        SweetShop Dashboard 🍬
      </h1>

      {/* FORM */}
      <div className="bg-gray-800 p-4 rounded mb-6">
        <input
          className="w-full p-2 mb-2 text-black rounded"
          placeholder="Sweet name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="w-full p-2 mb-2 text-black rounded"
          placeholder="Price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button
          onClick={handleSubmit}
          className="w-full bg-green-600 py-2 rounded"
        >
          {editingId ? "Update Sweet" : "Add Sweet"}
        </button>
      </div>

      {/* LIST */}
      <ul className="space-y-3">
        {sweets.map((sweet) => (
          <li
            key={sweet._id}
            className="flex justify-between items-center bg-gray-700 p-3 rounded"
          >
            <span>
              {sweet.name} — ₹{sweet.price}
            </span>

            <div className="space-x-2">
              <button
                onClick={() => handleEdit(sweet)}
                className="bg-blue-500 px-3 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(sweet._id)}
                className="bg-red-500 px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
