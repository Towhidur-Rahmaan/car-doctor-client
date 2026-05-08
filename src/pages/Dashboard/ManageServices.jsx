import { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";

const ManageServices = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/services`)
      .then((res) => res.json())
      .then((data) => setServices(data));
  }, []);

  const handleDelete = (id) => {
    const proceed = confirm("Delete this service?");
    if (proceed) {
      fetch(`${import.meta.env.VITE_API_URL}/services/${id}`, {
        method: "DELETE",
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.deletedCount > 0) {
            alert("Service Deleted");
            const remaining = services.filter((item) => item._id !== id);
            setServices(remaining);
          }
        });
    }
  };

  return (
    <div>
      <h2 className="text-4xl font-black text-orange-500 mb-10">
        Manage All Services
      </h2>

      <div className="space-y-6">
        {services.map((service) => (
          <div
            key={service._id}
            className="bg-white/5 border border-white/10 rounded-2xl p-5 flex justify-between items-center"
          >
            <div className="flex items-center gap-5">
              <img
                src={service.img}
                className="w-24 h-20 rounded-xl object-cover"
              />
              <div>
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="text-orange-500 font-semibold">
                  ${service.price}
                </p>
              </div>
            </div>

            <button
              onClick={() => handleDelete(service._id)}
              className="bg-red-600 px-5 py-3 rounded-xl"
            >
              <FaTrash />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageServices;
