import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../provider/AuthProvider";
import BookingRow from "./BookingRow";
import axios from "axios";
import Swal from "sweetalert2";

const Bookings = () => {
  const { user } = useContext(AuthContext);

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.email) return;

    axios
      .get(`${import.meta.env.VITE_API_URL}/bookings?email=${user.email}`, {
        withCredentials: true,
      })
      .then((res) => {
        setBookings(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [user]);

  // delete booking
  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete Booking?",
      text: "This booking will be removed permanently.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ea580c",
      cancelButtonColor: "#111827",
      confirmButtonText: "Yes Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`${import.meta.env.VITE_API_URL}/bookings/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              const remaining = bookings.filter(
                (booking) => booking._id !== id,
              );
              setBookings(remaining);

              Swal.fire({
                position: "top-end",
                icon: "success",
                title: "Booking Deleted Successfully",
                showConfirmButton: false,
                timer: 1500,
              });
            }
          });
      }
    });
  };

  // confirm booking
  const handleBookingConfirm = (id) => {
    fetch(`${import.meta.env.VITE_API_URL}/bookings/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status: "confirm" }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount > 0) {
          const remaining = bookings.filter((booking) => booking._id !== id);
          const updated = bookings.find((booking) => booking._id === id);
          updated.status = "confirm";
          setBookings([updated, ...remaining]);

          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Booking Approved",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });
  };

  const confirmed = bookings.filter((b) => b.status === "confirm").length;
  const pending = bookings.filter((b) => b.status !== "confirm").length;
  const totalCost = bookings.reduce((sum, b) => sum + Number(b.price), 0);

  // loading spinner
  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <span className="loading loading-spinner loading-lg text-orange-600"></span>
      </div>
    );
  }

  return (
    <div className="max-w-[1450px] mx-auto mt-20 px-4">
      {/* top hero */}
      <div className="rounded-[30px] bg-gradient-to-r from-black via-gray-900 to-orange-900 text-white p-10 md:p-14 shadow-[0_20px_60px_rgba(0,0,0,0.25)] mb-10">
        <h2 className="text-4xl md:text-5xl font-black mb-3">
          Welcome Back, {user?.displayName || "Customer"}
        </h2>
        <p className="text-orange-300">
          Here is your complete automotive booking management dashboard.
        </p>
      </div>

      {/* stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="rounded-[25px] p-8 bg-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.07)] border-l-[15px] border-orange-600">
          <h3 className="text-gray-500 mb-2">Total Bookings</h3>
          <h2 className="text-4xl font-black">{bookings.length}</h2>
        </div>

        <div className="rounded-[25px] p-8 bg-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.07)] border-l-[15px] border-green-500">
          <h3 className="text-gray-500 mb-2">Confirmed Services</h3>
          <h2 className="text-4xl font-black">{confirmed}</h2>
        </div>

        <div className="rounded-[25px] p-8 bg-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.07)] border-l-[15px] border-blue-500">
          <h3 className="text-gray-500 mb-2">Estimated Cost</h3>
          <h2 className="text-4xl font-black">${totalCost}</h2>
        </div>
      </div>

      {/* empty state */}
      {bookings.length === 0 ? (
        <div className="text-center py-20 bg-white/5 rounded-[30px] shadow-lg">
          <h2 className="text-3xl font-bold mb-3">No Bookings Found</h2>
          <p className="text-gray-500">You have not booked any service yet.</p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white/10 rounded-[30px] shadow-[0_20px_80px_rgba(0,0,0,0.08)] p-6">
          <table className="table">
            <thead>
              <tr className="text-lg text-gray-700">
                <th>Delete</th>
                <th>Service</th>
                <th>Email</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <BookingRow
                  key={booking._id}
                  booking={booking}
                  handleDelete={handleDelete}
                  handleBookingConfirm={handleBookingConfirm}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Bookings;
