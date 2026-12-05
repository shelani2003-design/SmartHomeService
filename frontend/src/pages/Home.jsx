
import { useState } from "react";
import { Link } from "react-router-dom";

const categories = [
  { icon: "⚡", name: "Electrical", description: "Electrical repairs & installations" },
  { icon: "🚿", name: "Plumbing", description: "Pipes, taps & water repairs" },
  { icon: "❄️", name: "AC Repair", description: "AC servicing & maintenance" },
  { icon: "🧹", name: "Cleaning", description: "Professional home cleaning" },
  { icon: "🔧", name: "Appliance Repair", description: "Repair your home appliances" },
  { icon: "🎨", name: "Painting", description: "Interior & exterior painting" },
];

const steps = [
  { number: "01", title: "Find a Service", text: "Choose the service you need for your home." },
  { number: "02", title: "Book a Professional", text: "Compare providers and book a suitable time." },
  { number: "03", title: "Get It Done", text: "Get your service completed with confidence." },
];

function Home() {
  const [search, setSearch] = useState("");

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase().trim())
  );

  return (
    <div className="min-h-screen bg-white text-slate-800">

      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-2xl font-extrabold text-blue-700">
            Smart<span className="text-slate-800">Home.</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link to="/" className="font-medium text-blue-700">Home</Link>
            <a href="#services" className="text-slate-600 hover:text-blue-700">Services</a>
            <a href="#how-it-works" className="text-slate-600 hover:text-blue-700">How It Works</a>
            <a href="#about" className="text-slate-600 hover:text-blue-700">About</a>
            <a href="#contact" className="text-slate-600 hover:text-blue-700">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/login" className="hidden rounded-lg px-4 py-2 font-semibold text-slate-700 hover:bg-slate-100 sm:block">
              Login
            </Link>
            <Link to="/register" className="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white shadow-md hover:bg-blue-700">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="overflow-hidden bg-gradient-to-br from-blue-50 via-white to-sky-100">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              Your home, our priority
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Home Services,
              <span className="block text-blue-600">Made Simple.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
              Find trusted professionals for all your home maintenance needs.
              Easy booking, reliable service and peace of mind.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#services" className="rounded-xl bg-blue-600 px-7 py-4 text-center font-bold text-white shadow-lg hover:bg-blue-700">
                Explore Services →
              </a>
              <a href="#how-it-works" className="rounded-xl border border-slate-300 bg-white px-7 py-4 text-center font-bold text-slate-700 hover:bg-slate-50">
                How It Works
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-6 text-sm text-slate-600">
              <span>✓ Trusted Professionals</span>
              <span>✓ Easy Booking</span>
              <span>✓ Quality Service</span>
            </div>
          </div>

          <div className="relative flex min-h-80 items-center justify-center">
            <div className="absolute h-72 w-72 rounded-full bg-blue-200/60 blur-3xl"></div>

            <div className="relative w-full max-w-md rounded-3xl border border-white bg-white p-8 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-800">Home Care Services</span>
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  Available
                </span>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {categories.slice(0, 4).map((item) => (
                  <Link
                    key={item.name}
                    to={`/services/${encodeURIComponent(item.name)}`}
                    className="rounded-2xl bg-slate-50 p-5 text-center hover:bg-blue-50"
                  >
                    <div className="text-4xl">{item.icon}</div>
                    <p className="mt-3 font-semibold text-slate-700">{item.name}</p>
                  </Link>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-blue-600 p-4 text-center text-white">
                <p className="font-bold">Everything your home needs</p>
                <p className="mt-1 text-sm text-blue-100">All in one place.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-blue-600">Our Services</p>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            What Does Your Home Need?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-500">
            Explore our range of home services and find the right professional for the job.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-md">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search services..."
            className="w-full rounded-xl border border-slate-200 px-5 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCategories.map((item) => (
            <div key={item.name} className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-4xl">
                {item.icon}
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-800">{item.name}</h3>
              <p className="mt-2 text-sm text-slate-500">{item.description}</p>

              <Link
                to={`/services/${encodeURIComponent(item.name)}`}
                className="mt-5 inline-block font-semibold text-blue-600 group-hover:text-blue-800"
              >
                Explore service →
              </Link>
            </div>
          ))}

          {filteredCategories.length === 0 && (
            <p className="col-span-full py-8 text-center text-slate-500">
              No matching services found.
            </p>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-blue-600">Simple Process</p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              How It Works
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="rounded-2xl bg-white p-8 text-center shadow-sm">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-xl font-extrabold text-blue-700">
                  {step.number}
                </div>
                <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-7 text-slate-500">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / CTA */}
      <section id="about" className="px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-blue-700 px-8 py-14 text-center text-white sm:px-16">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Need a Helping Hand at Home?
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-blue-100">
            Find the right service professional and make your home maintenance easier.
          </p>
          <a href="#services" className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-bold text-blue-700 hover:bg-blue-50">
            Find a Service
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-950 px-6 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row">
          <div>
            <h2 className="text-2xl font-extrabold">SmartHome.</h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">
              Making home services easier, safer and more convenient.
            </p>
          </div>

          <div>
            <p className="font-bold">Contact Us</p>
            <p className="mt-3 text-sm text-slate-400">Email: support@smarthome.lk</p>
            <p className="mt-2 text-sm text-slate-400">Sri Lanka</p>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          © 2026 SmartHome Service. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Home;

