
import { Link, useParams, useNavigate } from "react-router-dom";

function ServiceProviders() {
  const { categoryName, serviceName } = useParams();
  const navigate = useNavigate();

  const category = decodeURIComponent(categoryName);
  const service = decodeURIComponent(serviceName);

  const providers = [
    {
      id: 1,
      name: "Kasun Perera",
      experience: "5 Years Experience",
      rating: "4.9",
      reviews: 28,
      price: "Rs. 2,500",
      location: "Colombo",
      initials: "KP",
    },
    {
      id: 2,
      name: "Nimal Fernando",
      experience: "4 Years Experience",
      rating: "4.8",
      reviews: 21,
      price: "Rs. 2,000",
      location: "Nugegoda",
      initials: "NF",
    },
    {
      id: 3,
      name: "Saman Silva",
      experience: "6 Years Experience",
      rating: "4.7",
      reviews: 35,
      price: "Rs. 3,000",
      location: "Maharagama",
      initials: "SS",
    },
  ];

  const handleBooking = (provider) => {
    navigate(
      `/booking/${encodeURIComponent(category)}/${encodeURIComponent(service)}/${provider.id}`,
      {
        state: { provider },
      }
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <Link
          to={`/services/${encodeURIComponent(category)}/${encodeURIComponent(service)}`}
          className="text-blue-600 hover:underline"
        >
          ← Back to Service Details
        </Link>

        <div className="mt-8">
          <p className="font-semibold text-blue-600">{category}</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-800">
            Available Service Providers
          </h1>
          <p className="mt-2 text-slate-600">
            Professionals available for {service}
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {providers.map((provider) => (
            <div
              key={provider.id}
              className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-700">
                  {provider.initials}
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-800">
                    {provider.name}
                  </h2>
                  <p className="text-sm text-green-600">
                    ✓ Sample Verified Provider
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <p>⭐ {provider.rating} ({provider.reviews} Reviews)</p>
                <p>💼 {provider.experience}</p>
                <p>📍 {provider.location}</p>
                <p className="text-lg font-bold text-blue-700">
                  {provider.price}
                </p>
              </div>

              <button
                onClick={() => handleBooking(provider)}
                className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Book Now →
              </button>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-slate-500">
          These are sample provider profiles. Real provider details and prices
          will be connected later.
        </p>
      </div>
    </div>
  );
}

export default ServiceProviders;
