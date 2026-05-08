import { useContext } from "react";
import { useLoaderData } from "react-router-dom";
import { AuthContext } from "../../provider/AuthProvider";

const BookService = () => {
  const service = useLoaderData();
  const { _id, title, price, img } = service;
  const { user } = useContext(AuthContext);

  const handleBookService = (event) => {
    event.preventDefault();

    const form = event.target;
    const customerName = form.name.value;
    const date = form.date.value;
    const email = user?.email || "unregistered";

    const bookings = {
      customerName: customerName,
      img,
      email,
      date,
      service: title,
      service_id: _id,
      price,
      status: "Pending",
    };

    fetch(`${import.meta.env.VITE_API_URL}/bookings`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(bookings),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          alert("Booking Submitted Successfully");
          form.reset();
        }
      });
  };

  return (
    <div className="max-w-[1400px] mx-auto mt-20 px-4">
      {/* top hero */}
      <div
        className="h-[320px] rounded-[30px] overflow-hidden relative mb-16"
        style={{
          backgroundImage: `url(${img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
          <div className="text-center text-white">
            <h2 className="text-5xl font-black mb-4">Book Your Service</h2>
            <p className="text-orange-400 text-lg">{title}</p>
          </div>
        </div>
      </div>

      {/* form */}
      <form onSubmit={handleBookService}>
        <div className="bg-white rounded-[30px] shadow-[0_20px_80px_rgba(0,0,0,0.08)] p-10 md:p-16 border border-orange-100">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <label className="font-semibold">Customer Name</label>
              <input
                type="text"
                name="name"
                required
                defaultValue={user?.displayName}
                className="input input-bordered w-full mt-2 rounded-xl"
              />
            </div>

            <div>
              <label className="font-semibold">Email Address</label>
              <input
                type="email"
                readOnly
                defaultValue={user?.email}
                className="input input-bordered w-full mt-2 rounded-xl"
              />
            </div>

            <div>
              <label className="font-semibold">Booking Date</label>
              <input
                type="date"
                name="date"
                required
                className="input input-bordered w-full mt-2 rounded-xl"
              />
            </div>

            <div>
              <label className="font-semibold">Phone Number</label>
              <input
                type="text"
                name="phone"
                required
                placeholder="Enter phone number"
                className="input input-bordered w-full mt-2 rounded-xl"
              />
            </div>

            <div>
              <label className="font-semibold">Service Name</label>
              <input
                type="text"
                readOnly
                defaultValue={title}
                className="input input-bordered w-full mt-2 rounded-xl"
              />
            </div>

            <div>
              <label className="font-semibold">Service Price</label>
              <input
                type="text"
                readOnly
                defaultValue={`$${price}`}
                className="input input-bordered w-full mt-2 rounded-xl"
              />
            </div>
          </div>

          <div className="mt-8">
            <label className="font-semibold">Special Message</label>
            <textarea
              name="message"
              className="textarea textarea-bordered w-full mt-2 rounded-xl h-32"
              placeholder="Write your service requirements..."
            ></textarea>
          </div>

          <button className="mt-10 w-full py-4 rounded-2xl bg-gradient-to-r from-orange-600 to-orange-500 text-white text-xl font-bold hover:scale-[1.02] transition shadow-[0_0_25px_rgba(255,115,0,0.4)]">
            Confirm Booking Now
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookService;
