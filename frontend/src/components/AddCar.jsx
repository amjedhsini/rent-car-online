import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddCar() {
  const [form, setForm] = useState({ name: "", type: "", price: "", imageUrl: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("http://localhost:8000/api/cars/simple", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          type: form.type,
          price: Number(form.price),
          image: form.imageUrl || "https://via.placeholder.com/400x300?text=Car+Image",
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.details || "Failed to add car");
      }

      const data = await response.json();

      // Success! Clear form and show message
      alert(`Car "${form.name}" added successfully! It's now available for rent.`);

      // Clear form
      setForm({ name: "", type: "", price: "", imageUrl: "" });

      // Optional: Navigate to cars page to see the new car
      // navigate('/voiture');

    } catch (err) {
      setError(err.message || "Could not add car. Please try again.");
      console.error("Error adding car:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 mt-20">
      <h1 className="text-2xl font-bold mb-4">Add New Car</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Car Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g., Toyota Camry"
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Car Type *</label>
          <input
            name="type"
            value={form.type}
            onChange={handleChange}
            placeholder="e.g., Sedan, SUV, Sports"
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Price per Day *</label>
          <input
            name="price"
            value={form.price}
            onChange={handleChange}
            type="number"
            placeholder="e.g., 50"
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            min="1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Image URL</label>
          <input
            name="imageUrl"
            value={form.imageUrl}
            onChange={handleChange}
            type="url"
            placeholder="https://example.com/car-image.jpg (optional)"
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            Leave empty to use a default image. You can use image URLs from the web.
          </p>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full p-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
        >
          {loading ? "Adding..." : "Add Car"}
        </button>
      </form>

      <div className="mt-6 p-4 bg-blue-50 rounded">
        <h3 className="font-semibold mb-2">💡 Tips:</h3>
        <ul className="text-sm space-y-1 text-gray-700">
          <li>• Use descriptive car names (e.g., "Toyota Camry 2024")</li>
          <li>• Common types: Sedan, SUV, Sports, Luxury, Electric</li>
          <li>• Price should be per day in your currency</li>
          <li>• For images, you can use URLs from car websites or image hosting services</li>
        </ul>
      </div>
    </div>
  );
}
