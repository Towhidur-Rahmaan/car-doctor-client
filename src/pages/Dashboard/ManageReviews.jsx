import { useEffect, useState } from "react";
import { FaTrash, FaStar } from "react-icons/fa";
import { toast } from "react-toastify";

const ManageReviews = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/reviews`)
      .then((res) => res.json())
      .then((data) => setReviews(data));
  }, []);

  const handleDelete = (id) => {
    const proceed = confirm("Delete this review?");
    if (proceed) {
      fetch(`${import.meta.env.VITE_API_URL}/reviews/${id}`, {
        method: "DELETE",
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.deletedCount > 0) {
            toast.success("Review Deleted");
            setReviews(reviews.filter((review) => review._id !== id));
          }
        });
    }
  };

  return (
    <div>
      <h2 className="text-4xl font-black text-orange-500 mb-10">
        Manage Customer Reviews
      </h2>

      <div className="space-y-5">
        {reviews.map((review) => (
          <div
            key={review._id}
            className="bg-white/5 border border-white/10 rounded-3xl p-6 flex justify-between items-center"
          >
            <div>
              <h3 className="font-bold text-xl">{review.name}</h3>
              <p className="text-gray-500">{review.email}</p>

              <div className="flex text-orange-400 gap-1 my-2">
                {Array.from({ length: parseInt(review.rating) }).map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              <p className="text-gray-300 max-w-3xl">{review.message}</p>
            </div>

            <button
              onClick={() => handleDelete(review._id)}
              className="bg-red-600 px-5 py-4 rounded-xl"
            >
              <FaTrash />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageReviews;
