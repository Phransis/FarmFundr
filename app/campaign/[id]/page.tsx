"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useWallet } from "@/app/context/WalletContext";

export default function CampaignDetail() {
  const { walletData } = useWallet();
  const { id } = useParams();
  const [campaign, setCampaign] = useState<any>(null);

  useEffect(() => {
    fetch(`/api/campaigns/${id}`)
      .then((res) => res.json())
      .then((data) => setCampaign(data));
  }, [id]);

const handleFund = async () => {
  // After successful payment or on-chain funding
  const userWallet = walletData; // from context
  const res = await fetch("/api/hedera/mint-token", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ walletId: userWallet, amount: 10 }), // reward amount
  });
  const data = await res.json();
  alert("🎉 You’ve received AgroTokens for supporting this farmer!");
};


  if (!campaign) return <p>Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
      <h1 className="text-3xl font-bold mb-2 text-green-700">
        {campaign.title}
      </h1>
      <p className="text-gray-600 mb-4">{campaign.description}</p>
      <p className="font-semibold mb-3">Goal: ${campaign.goal}</p>
      <button
        onClick={handleFund}
        className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800"
      >
        Fund with PayPal
      </button>
    </div>
  );
}
