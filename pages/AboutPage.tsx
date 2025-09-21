import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white">
      <header
        className="bg-cover bg-center h-64"
        style={{ backgroundImage: "url('https://storage.googleapis.com/aai-web-samples/next-shared/eskada/1.jpeg')" }}
      >
        <div className="bg-black bg-opacity-50 h-full flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">About Eskada</h1>
        </div>
      </header>
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <section className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#0C3B2E] mb-6">Our Story</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Founded in the heart of Port Harcourt, Nigeria, Eskada was born from a simple yet powerful idea: to bridge the gap between dedicated local farmers and discerning consumers. We saw the incredible bounty of our land—the Niger Delta's rich waters teeming with catfish, the fertile soil yielding golden palm oil, and an abundance of fresh fruits and vegetables—and we envisioned a platform to share this wealth, both locally and with the world.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            We are more than a marketplace; we are a community. We work hand-in-hand with our farming partners, ensuring sustainable practices and fair compensation. This commitment allows us to guarantee that every product carrying the Eskada name is of the highest quality, fresh, and ethically sourced.
          </p>
          
          <div className="grid md:grid-cols-2 gap-12 mt-12 text-center md:text-left">
            <div>
                <h3 className="text-2xl font-bold text-[#0C3B2E] mb-4">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                    To empower Nigerian farmers and delight customers by providing a seamless connection to premium, sustainably sourced agricultural and fish farm products, while fostering economic growth within our community.
                </p>
            </div>
             <div>
                <h3 className="text-2xl font-bold text-[#0C3B2E] mb-4">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                    To become Nigeria's leading and most trusted e-commerce platform for agricultural goods and services, recognized for our commitment to quality, authenticity, and innovation.
                </p>
            </div>
          </div>

           <div className="mt-16 bg-gray-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-center text-[#0C3B2E] mb-6">Our Values</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <li className="text-center p-4">
                        <strong className="block text-lg text-[#0C3B2E]">Quality</strong>
                        <span className="text-gray-600">We never compromise on the freshness and quality of our products.</span>
                    </li>
                    <li className="text-center p-4">
                        <strong className="block text-lg text-[#0C3B2E]">Integrity</strong>
                        <span className="text-gray-600">We operate with transparency and honesty in all our dealings.</span>
                    </li>
                    <li className="text-center p-4">
                        <strong className="block text-lg text-[#0C3B2E]">Community</strong>
                        <span className="text-gray-600">We are committed to the growth and well-being of our local farmers and customers.</span>
                    </li>
                </ul>
           </div>
        </section>
      </main>
    </div>
  );
};

export default AboutPage;