import { useEffect, useState } from "react";
import axios from "axios";
import { FaCarSide, FaUserCog } from "react-icons/fa";
import Swal from "sweetalert2";

const statuses = [
  "Pending",
  "Mechanic Assigned",
  "In Progress",
  "Completed",
  "Delivered",
];

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/admin/bookings`, {
        withCredentials: true,
      })
      .then((res) => {
        setBookings(res.data);
      });
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    const res = await axios.patch(
      `${import.meta.env.VITE_API_URL}/admin/bookings/status/${id}`,
      { status: newStatus },
    );

    if (res.data.modifiedCount > 0) {
      const updated = bookings.map((booking) =>
        booking._id === id ? { ...booking, status: newStatus } : booking,
      );
      setBookings(updated);

      Swal.fire({
        icon: "success",
        title: "Booking Status Updated",
        timer: 1400,
        showConfirmButton: false,
      });
    }
  };

  const getStatusColor = (status) => {
    if (status === "Pending") return "bg-yellow-500/20 text-yellow-400";
    if (status === "Mechanic Assigned") return "bg-blue-500/20 text-blue-400";
    if (status === "In Progress") return "bg-purple-500/20 text-purple-400";
    if (status === "Completed") return "bg-green-500/20 text-green-400";
    if (status === "Delivered") return "bg-orange-500/20 text-orange-400";
  };

  return (
    <div className="text-white">
      {/* heading */}
      <div className="mb-10">
        <h2 className="text-4xl md:text-5xl font-black mb-3">
          Booking Mission Control
        </h2>
        <p className="text-gray-400">
          Manage every customer appointment, mechanic workflow and delivery
          progress from one premium control panel.
        </p>
      </div>

      {/* table wrapper */}
      <div className="overflow-x-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.4)] p-6">
        <table className="w-full">
          <thead>
            <tr className="text-left text-orange-400 border-b border-white/10">
              <th className="pb-4">Customer</th>
              <th className="pb-4">Service</th>
              <th className="pb-4">Date</th>
              <th className="pb-4">Price</th>
              <th className="pb-4">Current Status</th>
              <th className="pb-4">Update Status</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => (
              <tr
                key={booking._id}
                className="border-b border-white/5 hover:bg-white/5 transition"
              >
                {/* customer */}
                <td className="py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
                      <FaUserCog />
                    </div>
                    <div>
                      <h2 className="font-bold text-white">
                        {booking.customerName || "Unknown Driver"}
                      </h2>
                      <p className="text-xs text-gray-400">{booking.email}</p>
                    </div>
                  </div>
                </td>

                {/* service */}
                <td className="py-5 font-semibold text-gray-200">
                  <div className="flex items-center gap-2">
                    <FaCarSide className="text-orange-400" />
                    {booking.service}
                  </div>
                </td>

                {/* date */}
                <td className="py-5 text-gray-300">{booking.date}</td>

                {/* price */}
                <td className="py-5 font-bold text-orange-400">
                  ${booking.price}
                </td>

                {/* current status */}
                <td className="py-5">
                  <span
                    className={`px-4 py-2 rounded-full text-xs font-bold ${getStatusColor(
                      booking.status,
                    )}`}
                  >
                    {booking.status}
                  </span>
                </td>

                {/* select */}
                <td className="py-5">
                  <select
                    onChange={(e) =>
                      handleStatusChange(booking._id, e.target.value)
                    }
                    defaultValue={booking.status}
                    className="bg-black/40 border border-orange-500/20 text-white rounded-xl px-4 py-2 outline-none"
                  >
                    {statuses.map((status, i) => (
                      <option key={i} value={status} className="bg-black">
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageBookings;
