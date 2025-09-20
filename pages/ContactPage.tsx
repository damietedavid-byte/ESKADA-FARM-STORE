
import React, { useState } from 'react';

const ContactPage: React.FC = () => {
    const [formState, setFormState] = useState({ name: '', email: '', message: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically handle form submission (e.g., send to an API)
        console.log('Form submitted:', formState);
        setIsSubmitted(true);
    }
  return (
    <div className="bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-[#0C3B2E]">Get In Touch</h1>
          <p className="mt-4 text-lg text-gray-600">We'd love to hear from you. Whether you have a question, feedback, or a business inquiry, our team is ready to help.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-lg shadow-md">
            {isSubmitted ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                    <h2 className="text-2xl font-bold text-[#0C3B2E]">Thank You!</h2>
                    <p className="mt-2 text-gray-700">Your message has been sent successfully. We will get back to you shortly.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit}>
                    <h2 className="text-2xl font-bold text-[#0C3B2E] mb-6">Send us a Message</h2>
                    <div className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input type="text" name="name" id="name" required value={formState.name} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#D4AF37] focus:border-[#D4AF37] sm:text-sm" />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                            <input type="email" name="email" id="email" required value={formState.email} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#D4AF37] focus:border-[#D4AF37] sm:text-sm" />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                            <textarea id="message" name="message" rows={4} required value={formState.message} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#D4AF37] focus:border-[#D4AF37] sm:text-sm"></textarea>
                        </div>
                        <div>
                            <button type="submit" className="w-full bg-[#D4AF37] text-white py-3 px-4 rounded-md font-semibold hover:bg-yellow-600 transition-colors">Submit</button>
                        </div>
                    </div>
                </form>
            )}
          </div>

          <div className="space-y-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-[#0C3B2E] mb-4">Contact Information</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center"><span className="font-semibold w-20">Address:</span> 123 Eskada Way, Port Harcourt, Nigeria</li>
                <li className="flex items-center"><span className="font-semibold w-20">Email:</span> support@eskada.com</li>
                <li className="flex items-center"><span className="font-semibold w-20">Phone:</span> +234 800 ESKADA 0</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127224.2343751711!2d6.92463372572236!3d4.819198083897792!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1069cea5e334645f%3A0x7d645f516aabe3d6!2sPort%20Harcourt%2C%20Rivers!5e0!3m2!1sen!2sng!4v1689252410321!5m2!1sen!2sng"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Eskada Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
