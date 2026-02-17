import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

function UpdateNews() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [editingNews, setEditingNews] = useState(null);
  const [saving, setSaving] = useState(false);

  // ================= FETCH NEWS =================
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch("http://localhost/News-site/Backend/all-news");
        if (!res.ok) throw new Error("Failed to fetch news");

        const result = await res.json();
        setNews(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditingNews(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // image select
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setEditingNews(prev => ({
      ...prev,
      newImage: file
    }));
  };

  // ================= UPDATE NEWS =================
  const handleUpdate = async () => {
    if (!editingNews) return;

    try {
      setSaving(true);

      const user = JSON.parse(localStorage.getItem("user"));
      const token = user?.token;

      const formData = new FormData();
      formData.append("title", editingNews.title);
      formData.append("content", editingNews.content);

      // only send image if user selected one
      if (editingNews.newImage) {
        formData.append("image", editingNews.newImage);
      }

      const res = await fetch(
        `http://localhost/News-site/backend/admin-news/${editingNews.id}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}` // DO NOT SET CONTENT TYPE
          },
          body: formData
        }
      );

      const data = await res.json();
      console.log("SERVER:", data);

      if (!res.ok) throw new Error(data.error || "Update failed");

      // update UI
      setNews(prev =>
        prev.map(n =>
          n.id === editingNews.id
            ? {
                ...n,
                title: editingNews.title,
                content: editingNews.content,
                image: editingNews.newImage ? data.image || n.image : n.image
              }
            : n
        )
      );

      setEditingNews(null);

    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  // ================= UI =================
  return (
    <div>
      <h1 className="text-center mt-2 text-5xl font-bold">Update News</h1>

      {loading && <p className="text-center mt-4">Loading...</p>}
      {error && <p className="text-center mt-4 text-red-500">{error}</p>}

      {/* NEWS LIST */}
      <div className="p-4 grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {news.map(item => (
          <motion.div
            key={item.id}
            className="border p-4 rounded shadow bg-white flex flex-col"
          >
            <img
              src={`http://localhost/News-site/Backend/uploads/${item.image}`}
              alt={item.title}
              className="w-full h-48 object-cover rounded"
            />

            <h2 className="text-lg font-semibold mt-2">{item.title}</h2>
            <p className="text-sm mt-2 line-clamp-2 flex-grow">{item.content}</p>

            <button
              className="mt-3 bg-blue-700 text-white py-2 rounded"
              onClick={() => setEditingNews({ ...item })}
            >
              Edit
            </button>
          </motion.div>
        ))}
      </div>

      {/* EDIT MODAL */}
      {editingNews && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-96">
            <h2 className="text-xl font-bold mb-4">Edit News</h2>

            {/* existing image */}
            <img
              src={`http://localhost/News-site/Backend/uploads/${editingNews.image}`}
              alt="preview"
              className="w-full h-40 object-cover rounded mb-3"
            />

            {/* new image */}
            <input
              type="file"
              accept="image/*"
              className="mb-3"
              onChange={handleImageChange}
            />

            <input
              type="text"
              name="title"
              value={editingNews.title}
              onChange={handleChange}
              className="border w-full p-2 mb-3"
              placeholder="Title"
            />

            <textarea
              name="content"
              value={editingNews.content}
              onChange={handleChange}
              className="border w-full p-2 mb-3"
              rows={5}
              placeholder="Content"
            />

            <button
              className="bg-green-600 text-white px-4 py-2 rounded w-full"
              onClick={handleUpdate}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>

            <button
              className="mt-2 bg-gray-400 text-white px-4 py-2 rounded w-full"
              onClick={() => setEditingNews(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UpdateNews;
