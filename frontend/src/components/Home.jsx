import React, { useEffect, useState } from "react";
import PopUp from "./PopUp";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Home() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openPopUp, setOpenPopUp] = useState(null);
  const [del,setDel]=useState("");

  const navigator=useNavigate();

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch("http://localhost/News-site/Backend/all-news");

        if (!res.ok) throw new Error("Failed to fetch news");

        const result = await res.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  return (
    <div>
      <h1 className="text-center mt-2 text-5xl font-bold">News</h1>

      {loading && <p className="text-center mt-4">Loading...</p>}
      {error && <p className="text-center mt-4 text-red-500">{error}</p>}

      <div className="p-4 grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 ">
        {data.map((item) => {
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="p-4 shadow flex flex-col justify-between h-full bg-white cursor-pointer"
            >
              <div className="overflow-hidden rounded">
                <motion.img
                  src={`http://localhost/News-site/Backend/uploads/${item.image}`}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                />
              </div>

              <h2 className="text-lg font-semibold mt-2">{item.title}</h2>

              <p className="text-sm mt-2 line-clamp-2 flex-grow">
                {item.content}
              </p>

              <motion.button
                className="mt-4 w-full py-2 bg-gray-700 text-white rounded"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
                onClick={() => setOpenPopUp(item)}
              >
                See More
              </motion.button>
            </motion.div>
            
          );
        })}
      </div>
      <div>
        {openPopUp && (
          <PopUp data={openPopUp} onClose={() => setOpenPopUp(null)} />
        )}
      </div>
    </div>
  );
}

export default Home;
