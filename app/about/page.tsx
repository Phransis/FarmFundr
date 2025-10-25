export default function About() {
  return (
      <main className="min-h-screen bg-gradient-to-b from-green-50 to-white text-gray-800">   
          <section className="flex flex-col items-center px-10 py-20 max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-green-800 mb-6">About FarmFundr</h1>
            <p className="text-lg mb-8 text-gray-600 text-center">
                  FarmFundr is dedicated to empowering African farmers by connecting    
                  them with global funders through the Hedera blockchain. Our platform    
                  offers a transparent, efficient, and eco-friendly way to support
                  sustainable agriculture in Africa.      
            </p>
            <h2 className="text-3xl font-semibold text-green-800 mb-4">Our Mission</h2>
              <p className="text-lg mb-8 text-gray-600 text-center">  
                  To revolutionize agricultural funding in Africa by leveraging   
                  blockchain technology, fostering transparency, and promoting    
                  sustainable farming practices.
              </p>
              <h2 className="text-3xl font-semibold text-green-800 mb-4">Our Vision</h2>                      
              <p className="text-lg mb-8 text-gray-600 text-center">  
                  A future where every African farmer has access to the resources
                  they need to thrive, supported by a global community of funders 
                  through innovative blockchain solutions.    
              </p>
          </section>
        </main> 
    );      
}