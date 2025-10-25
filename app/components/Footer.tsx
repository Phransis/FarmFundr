export default function Footer() {
  return (
      <footer className="bg-green-800 text-white py-6 mt-12"> 
          <div className="max-w-6xl mx-auto px-4 text-center">    
            <p className="mb-2">© {new Date().getFullYear()} FarmFundr. All rights reserved.</p>
            <div className="space-x-4">
                  <a href="/about" className="hover:underline">About Us</a> 
                  <a href="/contact" className="hover:underline">Contact</a>  
                  <a href="/privacy" className="hover:underline">Privacy Policy</a>
            </div>
          </div>
      </footer> 
    );      
}