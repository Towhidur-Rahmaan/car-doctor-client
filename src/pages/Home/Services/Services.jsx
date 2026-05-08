import { useEffect, useState } from "react";
import ServicesCard from "./ServicesCard";
import { motion } from "framer-motion";
import { FaSearch } from "react-icons/fa";

const categories = ["All", "Engine", "Electrical", "Body", "Tires", "Cleaning"];

const Services = () => {
  const [services, setServices] = useState([]);
  const [displayServices, setDisplayServices] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [sortValue, setSortValue] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/services`)
      .then((res) => res.json())
      .then((data) => {
        setServices(data);
        setDisplayServices(data);
      });
  }, []);

  const detectCategory = (title) => {
    const lower = title.toLowerCase();

    if (lower.includes("engine") || lower.includes("oil")) return "Engine";

    if (lower.includes("electrical") || lower.includes("battery"))
      return "Electrical";

    if (lower.includes("body") || lower.includes("paint")) return "Body";

    if (lower.includes("wheel") || lower.includes("tire")) return "Tires";

    if (lower.includes("wash") || lower.includes("clean")) return "Cleaning";

    return "Engine";
  };

  useEffect(() => {
    let filtered = [...services];

    // search
    if (searchText) {
      filtered = filtered.filter((service) =>
        service.title.toLowerCase().includes(searchText.toLowerCase()),
      );
    }

    // category
    if (activeCategory !== "All") {
      filtered = filtered.filter(
        (service) => detectCategory(service.title) === activeCategory,
      );
    }

    // sort
    if (sortValue === "low") {
      filtered.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    }

    if (sortValue === "high") {
      filtered.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
    }
    setVisibleCount(6);
    setDisplayServices(filtered);
  }, [searchText, sortValue, activeCategory, services]);

  return (
    <section className="relative mt-20 md:mt-36 max-w-[1300px] mx-auto px-4 overflow-hidden">
      <div className="absolute top-10 left-0 w-72 h-72 bg-orange-500/20 blur-[140px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-500/10 blur-[150px] rounded-full"></div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="text-center mb-16 relative z-10"
      >
        <h3 className="text-orange-500 font-bold tracking-[4px] uppercase mb-3">
          Our Services
        </h3>

        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white mb-5">
          Premium Auto Care Solutions
        </h2>

        <p className="max-w-3xl mx-auto text-gray-400 leading-8 mb-10">
          Search, filter and explore all professional car repair services.
        </p>

        {/* SEARCH */}
        <div className="relative max-w-2xl mx-auto mb-8">
          <FaSearch className="absolute left-4 top-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search services..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-orange-500"
          />
        </div>

        {/* CATEGORY PILLS */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 rounded-full border transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-orange-600 border-orange-500 text-white shadow-[0_0_20px_rgba(255,115,0,0.4)]"
                  : "bg-white/5 border-white/10 text-gray-300 hover:border-orange-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* PRICE SORT CHIPS */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setSortValue("low")}
            className={`px-5 py-2 rounded-full ${
              sortValue === "low"
                ? "bg-orange-600 text-white"
                : "bg-white/5 text-gray-300"
            }`}
          >
            Low Price
          </button>

          <button
            onClick={() => setSortValue("high")}
            className={`px-5 py-2 rounded-full ${
              sortValue === "high"
                ? "bg-orange-600 text-white"
                : "bg-white/5 text-gray-300"
            }`}
          >
            High Price
          </button>

          <button
            onClick={() => {
              setSortValue("");
              setSearchText("");
              setActiveCategory("All");
            }}
            className="px-5 py-2 rounded-full bg-red-600/80 text-white"
          >
            Reset
          </button>
        </div>

        <p className="text-orange-400 font-semibold">
          {displayServices.length} Services Found
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 relative z-10">
        {displayServices.slice(0, visibleCount).map((service, index) => (
          <ServicesCard
            key={service._id}
            service={service}
            index={index}
            setSelectedService={setSelectedService}
          />
        ))}
      </div>
      <div className="text-center mt-14">
        {visibleCount < displayServices.length ? (
          <button
            onClick={() => setVisibleCount((prev) => prev + 3)}
            className="px-8 py-4 rounded-full bg-orange-600 text-white font-bold hover:scale-105 transition"
          >
            Load More Services
          </button>
        ) : displayServices.length > 6 ? (
          <button
            onClick={() => setVisibleCount(6)}
            className="px-8 py-4 rounded-full bg-white/10 text-white font-bold hover:scale-105 transition"
          >
            Show Less
          </button>
        ) : null}

        {selectedService && (
          <div className="fixed inset-0 bg-black/80 z-[999] flex justify-center items-center px-4">
            <div className="bg-[#111] max-w-2xl w-full rounded-3xl overflow-hidden border border-white/10 relative">
              <img
                src={selectedService.img}
                className="w-full h-[300px] object-cover"
              />

              <div className="p-8 text-white">
                <h2 className="text-3xl font-bold mb-4">
                  {selectedService.title}
                </h2>

                <p className="text-gray-400 leading-8 mb-5">
                  Premium automotive diagnostics and repair solution handled by
                  expert technicians with modern intelligent tools.
                </p>

                <h3 className="text-2xl font-black text-orange-500 mb-6">
                  ${selectedService.price}
                </h3>

                <div className="flex gap-4">
                  <button
                    onClick={() => setSelectedService(null)}
                    className="px-6 py-3 bg-white/10 rounded-xl"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;
