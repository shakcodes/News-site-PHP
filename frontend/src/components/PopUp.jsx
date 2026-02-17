import React from "react"
import { motion, AnimatePresence } from "framer-motion"

function PopUp({ data, onClose }) {
  return (
    <AnimatePresence>
      {data && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-white p-6 rounded shadow-lg max-w-lg w-full"
            initial={{ scale: 0.8, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 40 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-2">{data.title}</h2>

            <motion.img
              src={`http://localhost/News-site/Backend/uploads/${data.image}`}
              alt={data.title}
              className="w-full h-60 object-cover rounded mb-3"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            />

            <p className="text-sm overflow-y-scroll">{data.content}</p>

            <motion.button
              onClick={onClose}
              className="mt-4 w-full py-2 bg-gray-700 text-white rounded"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Close
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default PopUp
