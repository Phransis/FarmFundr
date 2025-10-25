import Link from "next/link";

export default function Navbar() {
  return (
    <>
      {/* Navbar */}
      <header className="flex justify-between items-center px-10 py-6">
        <h1 className="text-3xl font-bold text-green-700">🌾 FarmFundr</h1>
        <nav className="space-x-6">
          <Link href="#features" className="hover:text-green-600">
            Features
          </Link>
          <Link href="#how" className="hover:text-green-600">
            How It Works
          </Link>
          <Link href="campaigns" className="hover:text-green-600">
            Contact
          </Link>
          <Link
            href="/dashboard"
            className="bg-green-700 text-white px-5 py-2 rounded-full hover:bg-green-800"
          >
            Launch App
          </Link>
        </nav>
      </header>
    </>
  );
}