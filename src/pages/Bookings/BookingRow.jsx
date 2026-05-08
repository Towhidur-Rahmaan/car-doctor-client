const BookingRow = ({ booking, handleDelete }) => {
  const { _id, email, date, service, price, img, status } = booking;

  return (
    <tr className="hover:bg-orange-50 transition">
      <td>
        <button
          onClick={() => handleDelete(_id)}
          className="btn btn-circle btn-sm bg-red-500 text-white border-none hover:bg-red-700"
        >
          ✕
        </button>
      </td>

      <td>
        <div className="flex items-center gap-4">
          <img src={img} className="w-16 h-16 rounded-2xl object-cover" />
          <div>
            <h2 className="font-bold text-lg">{service}</h2>
            <p className="text-sm text-gray-400">{date}</p>
          </div>
        </div>
      </td>

      <td>{email}</td>

      <td className="font-bold text-orange-600">${price}</td>

      <td>
        <span
          className={`
      px-4 py-2 rounded-full text-xs font-bold text-white
      ${
        status === "Pending"
          ? "bg-yellow-500"
          : status === "Mechanic Assigned"
            ? "bg-blue-500"
            : status === "In Progress"
              ? "bg-orange-500"
              : status === "Completed"
                ? "bg-green-500"
                : "bg-purple-500"
      }
    `}
        >
          {status}
        </span>
      </td>
    </tr>
  );
};

export default BookingRow;
