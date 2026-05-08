import { useContext } from "react";
import { AuthContext } from "../../provider/AuthProvider";
import { toast } from "react-toastify";

const AddReview = () => {
  const { user } = useContext(AuthContext);

  const handleReview = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value;
    const message = form.message.value;
    const rating = form.rating.value;

    const reviewData = {
      name,
      email: user?.email,
      message,
      rating,
      date: new Date(),
    };

    fetch(`${import.meta.env.VITE_API_URL}/reviews`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(reviewData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          toast.success("Review Submitted Successfully");
          form.reset();
        }
      });
  };

  return (
    <div className="min-h-screen bg-[#050505] flex justify-center items-center px-4">
      <form
        onSubmit={handleReview}
        className="w-full max-w-3xl bg-white/5 border border-white/10 rounded-3xl p-10"
      >
        <h2 className="text-4xl font-black text-orange-500 mb-8">
          Submit Customer Review
        </h2>

        <div className="mb-5">
          <label className="text-gray-400">Name</label>
          <input
            type="text"
            name="name"
            required
            className="w-full mt-2 p-3 rounded-xl bg-black/30 border border-white/10 text-white"
          />
        </div>

        <div className="mb-5">
          <label className="text-gray-400">Rating (1-5)</label>
          <input
            type="number"
            min="1"
            max="5"
            name="rating"
            required
            className="w-full mt-2 p-3 rounded-xl bg-black/30 border border-white/10 text-white"
          />
        </div>

        <div className="mb-6">
          <label className="text-gray-400">Your Experience</label>
          <textarea
            name="message"
            rows="5"
            required
            className="w-full mt-2 p-3 rounded-xl bg-black/30 border border-white/10 text-white"
          ></textarea>
        </div>

        <button className="px-8 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 transition text-white font-bold">
          Submit Review
        </button>
      </form>
    </div>
  );
};

export default AddReview;
