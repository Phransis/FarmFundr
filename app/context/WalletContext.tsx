"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { HashConnect } from "hashconnect";
import { LedgerId } from "@hashgraph/sdk";

interface WalletContextType {
  walletData: string | null;
  connectWallet: () => void;
}

const WalletContext = createContext<WalletContextType>({
  walletData: null,
  connectWallet: () => {},
});

export const WalletProvider = ({ children }: { children: React.ReactNode }) => {
  const [hashConnect, setHashConnect] = useState<HashConnect | null>(null);
  const [walletData, setWalletData] = useState<string | null>(null);
  const [pairingModalOpen, setPairingModalOpen] = useState(false);

  useEffect(() => {
    const initHashConnect = async () => {
      const appMetadata = {
        name: "FarmFundr",
        description: "Hedera-powered Crowdfunding",
        icons: ["https://yourlogo.com/logo.png"],
        url: "https://yourdapp.com",
      };
      // Replace with your actual WalletConnect project ID
      const projectId = "12345678";
      const hc = new HashConnect(
        LedgerId.TESTNET,
        projectId,
        appMetadata,
        true
      );

      // Listen for wallet pairing
      hc.pairingEvent.on((pairingData: any) => {
        if (
          pairingData &&
          pairingData.accountIds &&
          pairingData.accountIds.length > 0
        ) {
          setWalletData(pairingData.accountIds[0]);
        }
      });

      // Listen for disconnects (optional)
      hc.disconnectionEvent.on(() => {
        setWalletData(null);
      });

      setHashConnect(hc);

      // Initialize connection
      await hc.init();

      // Restore from localStorage if available (optional, for session persistence)
      const saved = localStorage.getItem("hashconnectData");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.accountIds && parsed.accountIds.length > 0) {
            setWalletData(parsed.accountIds[0]);
          }
        } catch {}
      }
    };
    initHashConnect();
  }, []);

  const connectWallet = () => {
    if (hashConnect) {
      hashConnect.openPairingModal();
    }
  };

  return (
    <WalletContext.Provider value={{ walletData, connectWallet }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => useContext(WalletContext);
