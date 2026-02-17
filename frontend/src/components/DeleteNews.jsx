import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

function DeleteNews() {

  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedNews, setSelectedNews] = useState(null); // view details
  const [deleteId, setDeleteId] = useState(null); // confirm delete modal
  const [deleting, setDeleting] = useState(false);

  // FETCH NEWS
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

  // DELETE NEWS
  const handleDelete = async () => {
  if (!deleteId) return;

  try {
    setDeleting(true);

    const user = JSON.parse(localStorage.getItem("user"));
    const token = user?.token;

    const res = await fetch(
      `http://localhost/News-site/Backend/admin-news/${deleteId}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const text = await res.text();
    console.log("STATUS:", res.status);
    console.log("RESPONSE:", text);

    if (!res.ok) throw new Error(`Server error ${res.status}`);

    // remove from UI
    setNews(prev => prev.filter(n => n.id !== deleteId));
    setDeleteId(null);

  } catch (err) {
    console.error(err);
    alert(err.message);
  } finally {
    setDeleting(false);
  }
};


  return (
    <div>
      <h1 className="text-center mt-2 text-5xl font-bold">News</h1>

      {loading && <p className="text-center mt-4">Loading...</p>}
      {error && <p className="text-center mt-4 text-red-500">{error}</p>}

      <div className="p-4 grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {news.map((item) => (
          <motion.div
            key={item.id}
            className="border p-4 rounded shadow bg-white flex flex-col"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <img
              src={`http://localhost/News-site/Backend/uploads/${item.image}`}
              alt={item.title}
              className="w-full h-48 object-cover rounded"
            />

            <h2 className="text-lg font-semibold mt-2">{item.title}</h2>
            <p className="text-sm mt-2 line-clamp-2 flex-grow">{item.content}</p>

            <button
              className="mt-3 bg-gray-700 text-white py-2 rounded"
              onClick={() => setSelectedNews(item)}
            >
              See Details
            </button>

            <button
              className="mt-2 bg-red-700 text-white py-2 rounded"
              onClick={() => setDeleteId(item.id)}
            >
              Delete
            </button>
          </motion.div>
        ))}
      </div>

      {/* VIEW MODAL */}
      {selectedNews && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-96">
            <h2 className="text-xl font-bold">{selectedNews.title}</h2>
            <p className="mt-2">{selectedNews.content}</p>

            <button
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
              onClick={() => setSelectedNews(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM MODAL */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-80 text-center">
            <h2 className="text-xl font-bold">Delete this news?</h2>

            <button
              className="mt-4 bg-red-700 text-white px-4 py-2 rounded w-full"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? "Deleting..." : "Confirm Delete"}
            </button>

            <button
              className="mt-2 bg-gray-400 text-white px-4 py-2 rounded w-full"
              onClick={() => setDeleteId(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default DeleteNews;
