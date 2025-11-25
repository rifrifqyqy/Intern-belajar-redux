import { use, useEffect, useState } from "react";

import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./faeatures/products/productsSlice";

function App() {
  const [count, setCount] = useState(0);
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);
  const [visibleCount, setVisibleCount] = useState(8);
  const visibleItems = items.slice(0, visibleCount);
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch, visibleCount]);

  // Loading state
  if (status === "loading") {
    return <p>Loading products...</p>;
  }

  // Error state
  if (status === "failed") {
    return <p>Error: {error}</p>;
  }

  return (
    <>
      ss
      <main>
        <div className="grid grid-cols-4 gap-8">
          {visibleItems.map((product) => (
            <div
              key={product.id}
              className="border p-4 rounded-lg shadow-md flex flex-col items-center"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-32 h-32 object-contain mb-4"
              />
              <h2 className="text-lg font-semibold mb-2">{product.title}</h2>
              <p className="text-gray-700 mb-4">${product.price}</p>
              <button className="bg-blue-500 text-white px-4 py-2 rounded">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
        {visibleCount < items.length && (
          <div className="mt-6 text-center">
            <button
              onClick={() => setVisibleCount((prev) => prev + 8)}
              className="px-4 py-2 bg-gray-800 text-white rounded"
            >
              Load More
            </button>
          </div>
        )}
      </main>
    </>
  );
}

export default App;
