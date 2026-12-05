
import { Link, useParams } from "react-router-dom";

const serviceData = {
  Electrical: {
    icon: "⚡",
    description: "Electrical repairs and installation services",
    services: [
      { name: "Wiring Installation", icon: "🔌", description: "New electrical wiring and installations" },
      { name: "Light Installation", icon: "💡", description: "Install and replace lights" },
      { name: "Fan Repair", icon: "🌀", description: "Ceiling fan repairs and installations" },
      { name: "Switch & Socket Repair", icon: "🔋", description: "Repair switches and electrical sockets" },
      { name: "Electrical Fault Repair", icon: "🛠️", description: "Find and repair electrical faults" },
      { name: "CCTV Installation", icon: "📹", description: "Home CCTV installation services" },
    ],
  },
  Plumbing: {
    icon: "🚿",
    description: "Professional plumbing and water repair services",
    services: [
      { name: "Tap Repair", icon: "🚰", description: "Repair leaking and damaged taps" },
      { name: "Pipe Repair", icon: "🔧", description: "Fix damaged and leaking pipes" },
      { name: "Bathroom Plumbing", icon: "🚿", description: "Bathroom plumbing installations and repairs" },
      { name: "Toilet Repair", icon: "🚽", description: "Toilet repairs and maintenance" },
      { name: "Water Tank Cleaning", icon: "🛢️", description: "Water tank cleaning services" },
      { name: "Drain Cleaning", icon: "🧹", description: "Blocked drain cleaning services" },
    ],
  },
  "AC Repair": {
    icon: "❄️",
    description: "Air conditioning repair and maintenance services",
    services: [
      { name: "AC Servicing", icon: "❄️", description: "Regular AC cleaning and servicing" },
      { name: "AC Gas Refill", icon: "🧊", description: "Air conditioner gas refilling" },
      { name: "AC Installation", icon: "🔧", description: "New AC installation services" },
      { name: "AC Repair", icon: "🛠️", description: "Repair AC faults and problems" },
      { name: "AC Deep Cleaning", icon: "🧹", description: "Deep cleaning for air conditioners" },
      { name: "AC Maintenance", icon: "⚙️", description: "Regular AC maintenance services" },
    ],
  },
  Cleaning: {
    icon: "🧹",
    description: "Professional cleaning services for your home",
    services: [
      { name: "House Cleaning", icon: "🏠", description: "Complete home cleaning services" },
      { name: "Deep Cleaning", icon: "✨", description: "Detailed deep cleaning for your home" },
      { name: "Sofa Cleaning", icon: "🛋️", description: "Sofa and upholstery cleaning" },
      { name: "Bathroom Cleaning", icon: "🚿", description: "Professional bathroom cleaning" },
      { name: "Kitchen Cleaning", icon: "🍽️", description: "Kitchen and cooking area cleaning" },
      { name: "Move-in / Move-out Cleaning", icon: "📦", description: "Cleaning before moving in or out" },
    ],
  },
  "Appliance Repair": {
    icon: "🔧",
    description: "Home appliance repair and maintenance",
    services: [
      { name: "Washing Machine Repair", icon: "🧺", description: "Washing machine repairs" },
      { name: "Refrigerator Repair", icon: "🧊", description: "Fridge repair and maintenance" },
      { name: "TV Repair", icon: "📺", description: "Television repair services" },
      { name: "Microwave Repair", icon: "🍲", description: "Microwave oven repairs" },
      { name: "Oven Repair", icon: "🔥", description: "Electric and gas oven repairs" },
      { name: "Dishwasher Repair", icon: "🍽️", description: "Dishwasher repair services" },
    ],
  },
  Painting: {
    icon: "🎨",
    description: "Professional interior and exterior painting",
    services: [
      { name: "Interior Painting", icon: "🖌️", description: "Painting for interior walls" },
      { name: "Exterior Painting", icon: "🏡", description: "Exterior house painting" },
      { name: "Wall Painting", icon: "🎨", description: "Wall painting and finishing" },
      { name: "Ceiling Painting", icon: "🏠", description: "Ceiling painting services" },
      { name: "Door & Window Painting", icon: "🚪", description: "Painting doors and windows" },
      { name: "Wall Repair & Painting", icon: "🛠️", description: "Wall preparation and repainting" },
    ],
  },
};

function ServiceCategory() {
  const { categoryName } = useParams();
  const category = serviceData[categoryName];

  if (!category) {
    return <div className="p-10 text-center">Category not found.</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-100 bg-white px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link to="/" className="text-2xl font-extrabold text-blue-700">
            Smart<span className="text-slate-800">Home.</span>
          </Link>
          <Link to="/login" className="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700">
            Login
          </Link>
        </div>
      </nav>

      <section className="bg-gradient-to-br from-blue-50 to-sky-100 px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <Link to="/" className="font-semibold text-blue-600 hover:text-blue-800">
            ← Back to Home
          </Link>

          <div className="mt-8 text-center">
            <div className="text-6xl">{category.icon}</div>
            <h1 className="mt-5 text-4xl font-extrabold text-slate-900">
              {categoryName} Services
            </h1>
            <p className="mt-4 text-lg text-slate-600">{category.description}</p>
            <p className="mt-3 font-medium text-blue-700">Choose the service you need</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-blue-600">
            Available Services
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
            Explore {categoryName} Services
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {category.services.map((service) => (
            <div key={service.name} className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-4xl">
                {service.icon}
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-800">
                {service.name}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                {service.description}
              </p>

              <Link
                to={`/services/${encodeURIComponent(categoryName)}/${encodeURIComponent(service.name)}`}
                className="mt-6 block w-full rounded-xl bg-blue-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
              >
                View Details →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-slate-950 px-6 py-8 text-center text-sm text-slate-400">
        © 2026 SmartHome Service. All rights reserved.
      </footer>
    </div>
  );
}

export default ServiceCategory;
