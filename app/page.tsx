"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    householdSize: "", wasteOutput: "", livingSituation: "", budget: "",
    availableTime: "", dietaryHabits: "", transportationOptions: "", recyclingCapabilities: "",
  });
  const [report, setReport] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setReport("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Failed");
      else setReport(data.report);
    } catch { setError("An error occurred"); }
    finally { setLoading(false); }
  };

  const isValid = Object.values(form).every((v) => v);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-orange-400 mb-2">AI Zero-Waste Lifestyle Plan</h1>
          <p className="text-slate-400">Generate personalized zero-waste lifestyle transition plans</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "Household Size", name: "householdSize", options: ["1 person", "2 people", "3-4 people", "5+ people"] },
              { label: "Living Situation", name: "livingSituation", options: ["Apartment (no yard)", "House with small yard", "House with large yard", "Rural property"] },
              { label: "Budget for Switches", name: "budget", options: ["Minimal - reuse what I have", "Moderate - $50-200/month", "Flexible - willing to invest"] },
              { label: "Available Time for Planning", name: "availableTime", options: ["5-10 min/day", "15-30 min/day", "1+ hour/day"] },
              { label: "Dietary Habits", name: "dietaryHabits", options: ["Vegan", "Vegetarian", "Pescatarian", "Omnivore", "Meat-heavy"] },
              { label: "Transportation Options", name: "transportationOptions", options: ["Car-dependent", "Some public transit", "Bike/walk friendly area", "Car-free household"] },
            ].map((s) => (
              <div key={s.name}>
                <label className="block text-sm font-medium text-slate-300 mb-1">{s.label}</label>
                <select name={s.name} value={form[s.name as keyof typeof form]} onChange={handleChange}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option value="">Select</option>
                  {s.options.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            ))}
            {[
              { label: "Current Waste Output", name: "wasteOutput", options: ["Minimal - already low waste", "Average - typical household", "Above Average", "High - significant waste"] },
              { label: "Local Recycling Capabilities", name: "recyclingCapabilities", options: ["Basic - curbside only", "Moderate - drop-off available", "Good - comprehensive local program", "Excellent - zero-waste community"] },
            ].map((s) => (
              <div key={s.name}>
                <label className="block text-sm font-medium text-slate-300 mb-1">{s.label}</label>
                <select name={s.name} value={form[s.name as keyof typeof form]} onChange={handleChange}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option value="">Select</option>
                  {s.options.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>

          <button type="submit" disabled={!isValid || loading}
            className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${isValid && !loading ? "bg-orange-500 hover:bg-orange-600 text-white" : "bg-slate-700 text-slate-500 cursor-not-allowed"}`}>
            {loading ? "Generating Plan..." : "Generate Zero-Waste Plan"}
          </button>
        </form>

        {error && <div className="mt-6 p-4 bg-red-900/30 border border-red-700 rounded-lg text-red-300">{error}</div>}

        {report && (
          <div className="mt-8 bg-slate-900 rounded-xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-green-400 mb-4">Zero-Waste Lifestyle Plan</h2>
            <div className="text-slate-300 whitespace-pre-wrap">{report}</div>
          </div>
        )}
      </div>
    </div>
  );
}