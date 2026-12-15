
import { Link, useParams } from "react-router-dom";
import serviceBackground from "../assets/service-bg.png";
import BackButton from "../components/BackButton";

const serviceData = {
  Electrical: {
    icon: "⚡",
    description: "Electrical repairs and installation services",
    services: [
      { name: "Wiring Installation", icon: "🔌", description: "New electrical wiring and installations" },
      { name: "Light Installation", icon: "💡", description: "Install and replace lights" },
      { name: "Fan Repair", icon: "🌀", description: "Repair and install ceiling fans" },
      { name: "Switch & Socket Repair", icon: "🔘", description: "Repair switches and electrical sockets" },
      { name: "Electrical Fault Repair", icon: "⚙️", description: "Identify and repair electrical faults" },
      { name: "CCTV Installation", icon: "📹", description: "Install CCTV security systems" },
    ],
  },

  Plumbing: {
    icon: "🚿",
    description: "Professional plumbing and water system services",
    services: [
      { name: "Tap Repair", icon: "🚰", description: "Repair leaking and damaged taps" },
      { name: "Pipe Repair", icon: "🔧", description: "Repair damaged and leaking pipes" },
      { name: "Bathroom Plumbing", icon: "🚿", description: "Bathroom plumbing installation and repairs" },
      { name: "Toilet Repair", icon: "🚽", description: "Repair toilet and flushing systems" },
      { name: "Water Tank Cleaning", icon: "🛢️", description: "Clean and maintain water tanks" },
      { name: "Drain Cleaning", icon: "🧹", description: "Clean blocked drains and pipelines" },
    ],
  },

  "AC Repair": {
    icon: "❄️",
    description: "Air conditioning repair and maintenance services",
    services: [
      { name: "AC Servicing", icon: "❄️", description: "Regular AC servicing and maintenance" },
      { name: "AC Gas Refill", icon: "🧊", description: "Refill air conditioner gas" },
      { name: "AC Installation", icon: "🔧", description: "Install new air conditioning units" },
      { name: "AC Repair", icon: "🛠️", description: "Repair faulty air conditioning systems" },
      { name: "AC Deep Cleaning", icon: "🧹", description: "Deep clean AC filters and units" },
      { name: "AC Maintenance", icon: "⚙️", description: "Maintain AC performance and efficiency" },
    ],
  },

  Cleaning: {
    icon: "🧹",
    description: "Professional home and office cleaning services",
    services: [
      { name: "House Cleaning", icon: "🏠", description: "Complete house cleaning services" },
      { name: "Deep Cleaning", icon: "✨", description: "Detailed deep cleaning services" },
      { name: "Sofa Cleaning", icon: "🛋️", description: "Clean and refresh sofas" },
      { name: "Bathroom Cleaning", icon: "🚿", description: "Professional bathroom cleaning" },
      { name: "Kitchen Cleaning", icon: "🍽️", description: "Clean kitchen areas and surfaces" },
      { name: "Move-in / Move-out Cleaning", icon: "📦", description: "Cleaning before moving in or out" },
    ],
  },

  "Appliance Repair": {
    icon: "🔌",
    description: "Home appliance repair and maintenance services",
    services: [
      { name: "Washing Machine Repair", icon: "🧺", description: "Repair washing machine problems" },
      { name: "Refrigerator Repair", icon: "🧊", description: "Repair refrigerator issues" },
      { name: "TV Repair", icon: "📺", description: "Repair television problems" },
      { name: "Microwave Repair", icon: "🍲", description: "Repair microwave ovens" },
      { name: "Oven Repair", icon: "🔥", description: "Repair electric and kitchen ovens" },
      { name: "Dishwasher Repair", icon: "🍽️", description: "Repair dishwasher machines" },
    ],
  },

  Painting: {
    icon: "🎨",
    description: "Professional interior and exterior painting services",
    services: [
      { name: "Interior Painting", icon: "🏠", description: "Paint interior walls and rooms" },
      { name: "Exterior Painting", icon: "🏡", description: "Paint exterior walls and surfaces" },
      { name: "Wall Painting", icon: "🎨", description: "Professional wall painting services" },
      { name: "Ceiling Painting", icon: "🖌️", description: "Paint and refresh ceilings" },
      { name: "Door & Window Painting", icon: "🚪", description: "Paint doors and window frames" },
      { name: "Wall Repair & Painting", icon: "🛠️", description: "Repair damaged walls and repaint" },
    ],
  },
};

function ServiceCategory() {
  const { categoryName } = useParams();

  let decodedCategoryName = categoryName;

  try {
    decodedCategoryName = decodeURIComponent(categoryName || "");
  } catch {
    decodedCategoryName = categoryName || "";
  }

  const categoryEntry = Object.entries(serviceData).find(
    ([name]) =>
      name.toLowerCase().trim() ===
      decodedCategoryName.toLowerCase().trim()
  );

  const category = categoryEntry ? categoryEntry[1] : null;

  if (!category) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50">
        <h1 className="text-3xl font-bold text-gray-800">
          Category Not Found
        </h1>

        <Link
          to="/"
          className="mt-5 rounded-lg bg-blue-600 px-6 py-3 text-white"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-7xl">

        {/* Back Button */}
        <div className="mb-6">
          <BackButton />
        </div>

        {/* Category Banner */}
        <section className="relative mb-10 grid min-h-[300px] overflow-hidden rounded-3xl bg-blue-950 shadow-lg md:grid-cols-2">

          <div className="relative z-10 flex flex-col justify-center px-7 py-10 text-white sm:px-12 md:py-14">

            <p className="mb-3 font-semibold uppercase tracking-widest text-blue-200">
              SmartHome Services
            </p>

            <div className="mb-3 text-5xl">
              {category.icon}
            </div>

            <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              {decodedCategoryName} Services
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-7 text-blue-100 sm:text-base">
              {category.description}. Find trusted professionals and
              choose the right service for your home.
            </p>

            <div className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white">
              ✓ Trusted Home Service Professionals
            </div>

          </div>

          <div className="relative min-h-[220px] md:min-h-full">
            <img
              src={serviceBackground}
              alt={`${decodedCategoryName} services`}
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-blue-950/40 to-transparent md:from-blue-950/10" />
          </div>

        </section>

        {/* Available Services Heading */}
        <section className="mb-8">
          <p className="font-semibold text-blue-600">
            Explore {decodedCategoryName}
          </p>

          <h2 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
            Available Services
          </h2>

          <p className="mt-2 text-slate-500">
            Choose the service you need from our available options.
          </p>
        </section>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {category.services.map((service, index) => (
            <div
              key={index}
              className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-4xl">
                {service.icon}
              </div>

              <h3 className="mb-2 text-xl font-bold text-slate-800">
                {service.name}
              </h3>

              <p className="mb-6 flex-1 text-sm leading-6 text-slate-600">
                {service.description}
              </p>

              <Link
                to={`/services/${encodeURIComponent(
                  categoryEntry[0]
                )}/${encodeURIComponent(service.name)}`}
                className="inline-flex w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                Select Service →
              </Link>

            </div>
          ))}

        </div>

        {/* Bottom Section */}
        <div className="mt-12 rounded-2xl bg-blue-50 px-6 py-8 text-center">
          <h2 className="text-2xl font-bold text-slate-800">
            Need Help With Your Home?
          </h2>

          <p className="mt-3 text-slate-600">
            Explore our services and find the right professional for your needs.
          </p>

          <Link
            to="/"
            className="mt-6 inline-block font-semibold text-blue-700 hover:text-blue-900 hover:underline"
          >
            ← Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
}

export default ServiceCategory;
