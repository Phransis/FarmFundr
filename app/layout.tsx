import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
// import WalletConnectButton from "./components/WalletConnectButton";
// import { WalletProvider } from "./context/WalletContext";
import "./globals.css";

export const metadata = {
  title: "FarmFundr | Crowdfund African Agriculture",
  description:
    "Empowering African farmers through Hedera blockchain crowdfunding.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800 font-sans">
        {/* <WalletProvider> */}
          {/* <nav className="flex justify-between items-center p-4 bg-green-700 text-white">
            <h1 className="text-2xl font-bold">🌾 FarmFundr</h1>
            <WalletConnectButton />
          </nav> */}
        <Navbar />
          <main className="p-6">{children}</main>
        {/* </WalletProvider> */}
        <Footer />
      </body>
    </html>
  );
}

