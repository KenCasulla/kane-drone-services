'use client';

import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
          time: new Date().toLocaleString(),
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );

      alert('✅ Quote request sent successfully!');

      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
      });
    } catch (error: any) {
      console.error('========== EMAILJS ERROR ==========');
      console.log(error);
      console.log('Status:', error.status);
      console.log('Text:', error.text);
      console.log('===================================');

      alert(`Error ${error.status}: ${error.text}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#050B14]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-blue-400 uppercase tracking-[0.4em] text-sm">
            Contact Us
          </p>

          <h2 className="text-white text-4xl md:text-5xl font-bold mt-4">
            Ready To
            <span className="text-blue-400"> Elevate Your Project?</span>
          </h2>

          <p className="text-gray-400 mt-5">
            Tell us about your project and we will provide the right aerial
            solution.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#07101D] border border-white/10 rounded-3xl p-8"
          >
            <form onSubmit={sendEmail} className="space-y-5">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-[#050B14] border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-blue-400"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-[#050B14] border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-blue-400"
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                required
                pattern="[0-9]{10,15}"
                title="Please enter only numbers (10-15 digits)"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-[#050B14] border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-blue-400"
              />

              <select
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="w-full bg-[#050B14] border border-white/10 rounded-xl px-5 py-4 text-gray-400 outline-none focus:border-blue-400"
              >
                <option value="">Select Service</option>
                <option>Aerial Photography</option>
                <option>Real Estate Drone Services</option>
                <option>Construction Inspection</option>
                <option>Mapping & Survey</option>
              </select>

              <textarea
                name="message"
                placeholder="Tell us about your project"
                rows={5}
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-[#050B14] border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-blue-400"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 rounded-xl transition disabled:opacity-50"
              >
                {loading ? 'Sending...' : 'Request Quote'}
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-[#07101D] border border-white/10 rounded-2xl p-6 flex gap-5">
              <MapPin className="text-blue-400" />
              <div>
                <h3 className="text-white font-semibold">Location</h3>
                <p className="text-gray-400">United States</p>
              </div>
            </div>

            <div className="bg-[#07101D] border border-white/10 rounded-2xl p-6 flex gap-5">
              <Phone className="text-blue-400" />
              <div>
                <h3 className="text-white font-semibold">Phone</h3>
                <p className="text-gray-400">+1 484-533-7354</p>
              </div>
            </div>

            <div className="bg-[#07101D] border border-white/10 rounded-2xl p-6 flex gap-5">
              <Mail className="text-blue-400" />
              <div>
                <h3 className="text-white font-semibold">Email</h3>
                <p className="text-gray-400">kanedroneservicesllc@gmail.com</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
