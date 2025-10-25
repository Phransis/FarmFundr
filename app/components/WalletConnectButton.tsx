"use client";

import { useWallet } from "../context/WalletContext";


export default function WalletConnectButton() {
  const { walletData, connectWallet } = useWallet();

  if (walletData) {
    const short = `${walletData.slice(0, 6)}...${walletData.slice(-4)}`;
    return (
      <button className="bg-white text-green-700 px-4 py-2 rounded-lg font-semibold">
        {short}
      </button>
    );
  }

  return (
    <button
      onClick={connectWallet}
      className="bg-white text-green-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200"
    >
      Connect Wallet
    </button>
  );
}
