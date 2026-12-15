
import { Link } from "react-router-dom";
import { useState } from "react";
import { apiRequest } from "../utils/api";

function Register() {
  const [role, setRole] = useState("customer");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    const formData = new FormData(e.target);
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    const commonData = {
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      address: formData.get("address"),
    };

    try {
      setLoading(true);

      if (role === "customer") {
        await apiRequest("/customers", {
          method: "POST",
          body: JSON.stringify(commonData),
        });
      } else {
        const providerData = {
          ...commonData,
          serviceCategory: formData.get("serviceCategory"),
          experience: Number(formData.get("experience")),
        };

        await apiRequest("/providers", {
          method: "POST",
          body: JSON.stringify(providerData),
        });
      }

      setMessage(
        "Registration details saved successfully! Authentication will be enabled in a later step."
      );

      e.target.reset();
    } catch (error) {
      setMessage(error.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-xl">

        <Link to="/" className="text-2xl font-extrabold text-blue-700">
          Smart<span className="text-slate-800">Home.</span>
        </Link>

        <h2 className="mt-8 text-3xl font-bold text-slate-900">
          Create Account
        </h2>

        <p className="mt-2 text-slate-500">
          Join SmartHome and make home services easier.
        </p>

        <form onSubmit={handleRegister} className="mt-8 space-y-5">

          <div>
            <label className="mb-2 block font-semibold">Register As</label>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setRole("customer");
                  setMessage("");
                }}
                className={`rounded-xl border p-3 font-semibold ${
                  role === "customer"
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-slate-200 text-slate-600"
                }`}
              >
                Customer
              </button>

              <button
                type="button"
                onClick={() => {
                  setRole("provider");
                  setMessage("");
                }}
                className={`rounded-xl border p-3 font-semibold ${
                  role === "provider"
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-slate-200 text-slate-600"
                }`}
              >
                Service Provider
              </button>
            </div>
          </div>

          <div>
            <label className="mb-2 block font-semibold">Full Name</label>
            <input
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">Email Address</label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">Phone Number</label>
            <input
              name="phone"
              type="tel"
              placeholder="07X XXX XXXX"
              pattern="[0-9]{10}"
              title="Enter a 10-digit phone number"
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">Address</label>
            <input
              name="address"
              type="text"
              placeholder="Enter your address"
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          {role === "provider" && (
            <>
              <div>
                <label className="mb-2 block font-semibold">
                  Service Category
                </label>
                <select
                  name="serviceCategory"
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                >
                  <option value="">Select your service</option>
                  <option>Electrical</option>
                  <option>Plumbing</option>
                  <option>AC Repair</option>
                  <option>Cleaning</option>
                  <option>Appliance Repair</option>
                  <option>Painting</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block font-semibold">
                  Experience (Years)
                </label>
                <input
                  name="experience"
                  type="number"
                  min="0"
                  max="60"
                  placeholder="Enter your experience"
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>
            </>
          )}

          <div>
            <label className="mb-2 block font-semibold">Password</label>
            <input
              name="password"
              type="password"
              placeholder="Create a password"
              required
              minLength={8}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Confirm Password
            </label>
            <input
              name="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              required
              minLength={8}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          {message && (
            <p className="rounded-xl bg-blue-50 p-3 text-sm text-blue-700">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 py-3 font-bold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Registering..." : "Create Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link to="/login" className="font-bold text-blue-600">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
