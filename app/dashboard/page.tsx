"use client";

import { useState } from "react";

export default function Dashboard() {
  const [form, setForm] = useState({ title: "", description: "", goal: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const createCampaign = async () => {
    setLoading(true);
    const res = await fetch("/api/campaigns/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    console.log("Creating campaign with data:", form);
    const data = await res.json();
    setLoading(false);
    if (data.message) {
      setSuccess("✅ Campaign created successfully!");
      setForm({ title: "", description: "", goal: "" });
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white shadow p-6 rounded-2xl">
      <h2 className="text-2xl font-bold mb-4 text-green-700">
        Create New Campaign
      </h2>
      <input
        className="w-full border p-3 mb-3 rounded-lg"
        placeholder="Farm Project Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <textarea
        className="w-full border p-3 mb-3 rounded-lg"
        placeholder="Project Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <input
        type="number"
        className="w-full border p-3 mb-3 rounded-lg"
        placeholder="Funding Goal (USD)"
        value={form.goal}
        onChange={(e) => setForm({ ...form, goal: e.target.value })}
      />
      <button
        onClick={createCampaign}
        disabled={loading}
        className="w-full bg-green-700 text-white py-3 rounded-lg hover:bg-green-800"
      >
        {loading ? "Creating..." : "Create Campaign"}
      </button>
      {success && <p className="text-green-600 mt-3">{success}</p>}
    </div>
  );
}
