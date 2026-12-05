
import { Link, useParams } from "react-router-dom";

function ServiceDetails() {
  const { categoryName, serviceName } = useParams();

  const decodedCategory = decodeURIComponent(categoryName);
  const decodedService = decodeURIComponent(serviceName);

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <Link
          to={`/services/${encodeURIComponent(decodedCategory)}`}
          className="text-blue-600 hover:underline"
        >
          ← Back to {decodedCategory}
        </Link>

        <div className="mt-8 rounded-2xl bg-white p-8 shadow-sm">
          <p className="font-semibold text-blue-600">{decodedCategory}</p>

          <h1 className="mt-3 text-3xl font-bold text-slate-800">
            {decodedService}
          </h1>

          <p className="mt-4 leading-7 text-slate-600">
            Find trusted professionals for your {decodedService.toLowerCase()} needs.
            Choose a suitable service provider and book your service easily.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl bg-blue-50 p-5">
              <h2 className="font-bold text-slate-800">Professional Service</h2>
              <p className="mt-2 text-sm text-slate-600">
                Explore service providers with relevant experience.
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 p-5">
              <h2 className="font-bold text-slate-800">Flexible Booking</h2>
              <p className="mt-2 text-sm text-slate-600">
                Select a provider that suits your requirements.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-bold text-slate-800">Service Pricing</h2>
            <p className="mt-2 text-slate-600">
              Pricing will depend on the selected service provider and service
              requirements.
            </p>
          </div>

          <Link
            to={`/service-providers/${encodeURIComponent(decodedCategory)}/${encodeURIComponent(decodedService)}`}
            className="mt-8 inline-block rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Find Service Providers →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ServiceDetails;
