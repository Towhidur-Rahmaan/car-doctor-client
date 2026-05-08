import { useNavigate } from "react-router-dom";

const AddService = () => {
  const navigate = useNavigate();

  const handleAddService = (e) => {
    e.preventDefault();

    const form = e.target;

    const newService = {
      title: form.title.value,
      img: form.img.value,
      price: form.price.value,
      service_id: form.service_id.value,
    };

    fetch(`${import.meta.env.VITE_API_URL}/services`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newService),
    })
      .then((res) => res.json())
      .then((data) => {
        alert("Service Added");
        navigate("/dashboard/manageServices");
      });
  };

  return (
    <div>
      <h2 className="text-4xl font-black text-orange-500 mb-10">
        Add New Service
      </h2>

      <form onSubmit={handleAddService} className="space-y-5 max-w-xl">
        <input
          name="title"
          placeholder="Service Title"
          className="w-full p-4 rounded-xl bg-black border border-white/10"
        />
        <input
          name="img"
          placeholder="Image URL"
          className="w-full p-4 rounded-xl bg-black border border-white/10"
        />
        <input
          name="price"
          placeholder="Price"
          className="w-full p-4 rounded-xl bg-black border border-white/10"
        />
        <input
          name="service_id"
          placeholder="Service ID"
          className="w-full p-4 rounded-xl bg-black border border-white/10"
        />

        <button className="bg-orange-600 px-8 py-4 rounded-xl font-bold">
          Add Service
        </button>
      </form>
    </div>
  );
};

export default AddService;
