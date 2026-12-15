
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";
import BackButton from "../components/BackButton";
import serviceBackground from "../assets/service-bg.png";

function ServiceProviders() {
  const { categoryName, serviceName } = useParams();
  const navigate = useNavigate();

  const category = decodeURIComponent(categoryName);
  const service = decodeURIComponent(serviceName);

  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProviders = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await apiRequest("/providers");

        const approvedProviders = data
          .filter(
            (provider) =>
              provider.verified === true &&
              provider.serviceCategory?.toLowerCase() ===
                category.toLowerCase()
          )
          .map((provider) => ({
            ...provider,
            name: provider.fullName,
            experience: `${provider.experience} Years Experience`,
            location: provider.address,
            initials: provider.fullName
              .split(" ")
              .map((word) => word[0])
              .join("")
              .toUpperCase()
              .slice(0, 2),
          }));

        setProviders(approvedProviders);
      } catch (err) {
        setError(err.message || "Unable to load service providers.");
      } finally {
        setLoading(false);
      }
    };

    fetchProviders();
  }, [category]);

  const handleBooking = (provider) => {
    navigate(
      `/booking/${encodeURIComponent(category)}/${encodeURIComponent(service)}/${provider.id}`,
      {
        state: { provider },
      }
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-7xl">

        {/* Back Button */}
        <div className="mb-6">
          <BackButton />
        </div>

        {/* Service Image Banner */}
        <section className="relative mb-10 grid min-h-[300px] overflow-hidden rounded-3xl bg-blue-950 shadow-lg md:grid-cols-2">

          <div className="relative z-10 flex flex-col justify-center px-7 py-10 text-white sm:px-12 md:py-14">

            <p className="mb-3 font-semibold uppercase tracking-widest text-blue-200">
              {category} Services
            </p>

            <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Find the Right Professional for Your Home
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-7 text-blue-100 sm:text-base">
              Discover trusted and verified professionals for your{" "}
              {service.toLowerCase()} needs. Choose a provider and book your
              service easily.
            </p>

            <div className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white">
              <span>✓</span>
              Trusted & Verified Professionals
            </div>
          </div>

          <div className="relative min-h-[220px] md:min-h-full">
            <img
              src={serviceBackground}
              alt={`${category} home service`}
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-blue-950/40 to-transparent md:from-blue-950/10" />
          </div>

        </section>

        {/* Provider Heading */}
        <section className="mb-8">
          <p className="font-semibold text-blue-600">
            {category} / {service}
          </p>

          <h2 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
            Available Service Providers
          </h2>

          <p className="mt-2 text-slate-500">
            Choose a verified professional for your service.
          </p>
        </section>

        {/* Loading */}
        {loading && (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <p className="text-slate-600">
              Loading service providers...
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="rounded-xl bg-red-50 p-5 text-center text-red-600">
            {error}
          </div>
        )}

        {/* No Providers */}
        {!loading && !error && providers.length === 0 && (
          <div className="rounded-2xl border border-slate-100 bg-white px-6 py-12 text-center shadow-sm">
            <div className="mb-4 text-5xl">👨‍🔧</div>

            <h2 className="text-xl font-bold text-slate-800">
              No Approved Providers Yet
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-slate-600">
              There are currently no approved service providers in this
              category. Please check again later.
            </p>
          </div>
        )}

        {/* Provider Cards */}
        {!loading && !error && providers.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {providers.map((provider) => (
              <div
                key={provider.id}
                className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                <div className="flex items-center gap-4">

                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-700">
                    {provider.initials}
                  </div>

                  <div className="min-w-0">
                    <h3 className="break-words text-lg font-bold text-slate-800">
                      {provider.name}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-green-600">
                      ✓ Verified Provider
                    </p>
                  </div>

                </div>

                <div className="mt-6 flex-1 space-y-4 border-t border-slate-100 pt-5 text-sm text-slate-600">

                  <p className="flex items-center gap-3">
                    <span className="text-lg">💼</span>
                    {provider.experience}
                  </p>

                  <p className="flex items-center gap-3">
                    <span className="text-lg">📍</span>
                    <span className="break-words">{provider.location}</span>
                  </p>

                  <p className="flex items-center gap-3">
                    <span className="text-lg">🛠️</span>
                    {provider.serviceCategory}
                  </p>

                </div>

                <button
                  onClick={() => handleBooking(provider)}
                  className="mt-6 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
                >
                  Book Now →
                </button>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default ServiceProviders;
