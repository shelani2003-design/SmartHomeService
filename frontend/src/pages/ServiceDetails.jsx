
import { Link, useParams } from "react-router-dom";
import BackButton from "../components/BackButton";
import serviceBackground from "../assets/service-bg.png";

function ServiceDetails() {
  const { categoryName, serviceName } = useParams();

  const decodedCategory = decodeURIComponent(categoryName);
  const decodedService = decodeURIComponent(serviceName);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-7xl">

        {/* Back Button */}
        <div className="mb-6">
          <BackButton />
        </div>

        {/* Service Banner */}
        <section className="relative mb-10 grid min-h-[300px] overflow-hidden rounded-3xl bg-blue-950 shadow-lg md:grid-cols-2">

          <div className="relative z-10 flex flex-col justify-center px-7 py-10 text-white sm:px-12 md:py-14">

            <p className="mb-3 font-semibold uppercase tracking-widest text-blue-200">
              {decodedCategory} Services
            </p>

            <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              {decodedService}
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-7 text-blue-100 sm:text-base">
              Find trusted professionals for your{" "}
              {decodedService.toLowerCase()} needs. Explore experienced
              service providers and book your service easily.
            </p>

            <Link
              to={`/service-providers/${encodeURIComponent(decodedCategory)}/${encodeURIComponent(decodedService)}`}
              className="mt-7 inline-block w-fit rounded-xl bg-white px-7 py-3 font-bold text-blue-700 transition hover:bg-blue-100"
            >
              Find Service Providers →
            </Link>

          </div>

          <div className="relative min-h-[220px] md:min-h-full">
            <img
              src={serviceBackground}
              alt={`${decodedCategory} service`}
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-blue-950/40 to-transparent md:from-blue-950/10" />
          </div>

        </section>

        {/* Service Information */}
        <section className="mb-10">
          <p className="font-semibold text-blue-600">
            {decodedCategory} / {decodedService}
          </p>

          <h2 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
            About This Service
          </h2>

          <p className="mt-3 max-w-3xl leading-7 text-slate-600">
            Get reliable help from professionals who provide{" "}
            {decodedService.toLowerCase()} services. Choose a suitable
            provider based on your requirements and arrange your booking
            conveniently.
          </p>
        </section>

        {/* Service Benefits */}
        <section className="grid gap-6 md:grid-cols-2">

          <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:shadow-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">
              👨‍🔧
            </div>

            <h2 className="text-xl font-bold text-slate-800">
              Professional Service
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              Explore verified service providers with relevant experience
              in {decodedService.toLowerCase()}.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:shadow-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">
              📅
            </div>

            <h2 className="text-xl font-bold text-slate-800">
              Flexible Booking
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              Select a provider that suits your requirements and arrange
              a convenient booking.
            </p>
          </div>

        </section>

        {/* Pricing */}
        <section className="mt-8 rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-2xl">
              💰
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Service Pricing
              </h2>

              <p className="mt-3 leading-7 text-slate-600">
                Pricing will depend on the selected service provider and
                the requirements of your service.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom Action */}
        <div className="mt-10 rounded-2xl bg-blue-50 px-6 py-8 text-center">
          <h2 className="text-2xl font-bold text-slate-800">
            Ready to Book Your Service?
          </h2>

          <p className="mt-3 text-slate-600">
            Find a suitable professional for your {decodedService.toLowerCase()} needs.
          </p>

          <Link
            to={`/service-providers/${encodeURIComponent(decodedCategory)}/${encodeURIComponent(decodedService)}`}
            className="mt-6 inline-block rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Find Service Providers →
          </Link>
        </div>

      </div>
    </div>
  );
}

export default ServiceDetails;
