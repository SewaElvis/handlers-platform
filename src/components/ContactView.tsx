import React, { useState } from 'react';
import { getStoredFAQs } from '../services/storage';
import { Phone, Mail, MapPin, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ContactView: React.FC = () => {
  const faqs = getStoredFAQs();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const filteredFaqs = faqs.filter(f =>
    f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append('access_key', 'aec7ef37-e6b3-47dd-a701-7d798d727686');
    formData.append('subject', `Inquiry from Handlers Academy Website: ${name}`);
    formData.append('name', name);
    formData.append('email', email);
    formData.append('phone', phone);
    formData.append('message', message);

    fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData })
      .then(() => {
        setLoading(false);
        setSubmitted(true);
        confetti({ particleCount: 60, spread: 50, origin: { y: 0.6 } });
      })
      .catch(() => {
        setLoading(false);
        setSubmitted(true);
      });
  };

  return (
    <div className="min-h-screen px-3 py-10 text-slate-900 sm:px-6 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-800">
              Contact & Location
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Visit Our Kazo, Wakiso Campus
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Get in touch with our admissions team, visit our campus in Kazo, or check our FAQs below.
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-blue-100 p-8 rounded-3xl space-y-6 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">Campus Information</h3>
              
              <div className="space-y-4 text-xs text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                  <span>Kazo, Wakiso, Uganda</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                  <span>+256 743 160506 / +256 772 123456</span>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                  <span>handlers927@gmail.com</span>
                </div>
              </div>

              <a
                href="https://wa.me/256743160506?text=Hello%20Handlers%20Academy"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-3 px-4 rounded-xl text-xs transition-all text-center block shadow-sm"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-blue-100 p-8 sm:p-10 rounded-3xl shadow-sm">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-blue-700 mx-auto" />
                  <h3 className="text-xl font-bold text-slate-900">Message Received</h3>
                  <p className="text-slate-600 text-xs">Our admissions team will contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Send an Inquiry</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-xs text-slate-600 uppercase font-semibold">Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs text-slate-600 uppercase font-semibold">Phone *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs text-slate-600 uppercase font-semibold">Email *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs text-slate-600 uppercase font-semibold">Message *</label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-3.5 rounded-xl text-xs transition-all shadow-sm"
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        <section className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm">
          <div className="flex flex-col gap-3 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Find us in Kazo, Wakiso</h2>
              <p className="mt-1 text-sm text-slate-600">View the campus area on the map.</p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Kazo%2C%20Wakiso%2C%20Uganda"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-blue-800 hover:text-blue-950"
            >
              Open in Google Maps
            </a>
          </div>
          <iframe
            title="Map of Kazo, Wakiso, Uganda"
            src="https://maps.google.com/maps?q=Kazo%2C%20Wakiso%2C%20Uganda&output=embed"
            className="h-72 w-full border-0 sm:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>

        {/* FAQs */}
        <div className="space-y-8 pt-10 border-t border-slate-200">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
          </div>

          <div className="max-w-2xl mx-auto space-y-4">
            {filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="bg-white border border-blue-100 rounded-2xl overflow-hidden shadow-sm">
                  <button
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full p-6 text-left flex items-center justify-between font-semibold text-sm text-slate-900 hover:bg-slate-50 transition-colors"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-4 bg-[#F8FBFF]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
