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
    <div className="min-h-screen bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-medium uppercase tracking-widest text-neutral-400 bg-white/10 px-4 py-1 rounded-full border border-white/10">
            Contact & Location
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-white">
            Visit Our Kazo, Wakiso Campus
          </h1>
          <p className="text-neutral-400 text-sm">
            Get in touch with our admissions team or check our FAQs below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-neutral-900/70 backdrop-blur-3xl border border-white/15 p-8 rounded-3xl space-y-6 shadow-2xl">
              <h3 className="text-xl font-semibold text-white">Campus Information</h3>
              
              <div className="space-y-4 text-xs text-neutral-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>Kazo, Wakiso, Uganda</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>+256 743 160506 / +256 772 123456</span>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>handlers927@gmail.com</span>
                </div>
              </div>

              <a
                href="https://wa.me/256743160506?text=Hello%20Handlers%20Academy"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-white hover:bg-neutral-200 text-black font-semibold py-3 px-4 rounded-xl text-xs transition-all text-center block shadow-md"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-neutral-900/70 backdrop-blur-3xl border border-white/15 p-8 sm:p-10 rounded-3xl shadow-2xl">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-white mx-auto" />
                  <h3 className="text-xl font-semibold text-white">Message Received</h3>
                  <p className="text-neutral-400 text-xs">Our admissions team will contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <h3 className="text-xl font-semibold text-white mb-4">Send an Inquiry</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-xs text-neutral-400 uppercase">Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-3 bg-black/60 border border-white/15 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs text-neutral-400 uppercase">Phone *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full p-3 bg-black/60 border border-white/15 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs text-neutral-400 uppercase">Email *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-3 bg-black/60 border border-white/15 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs text-neutral-400 uppercase">Message *</label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-3 bg-black/60 border border-white/15 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-white"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-white hover:bg-neutral-200 text-black font-semibold py-3.5 rounded-xl text-xs transition-all"
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* FAQs */}
        <div className="space-y-8 pt-10 border-t border-white/10">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-2xl font-semibold text-white">Frequently Asked Questions</h2>
          </div>

          <div className="max-w-2xl mx-auto space-y-4">
            {filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="bg-neutral-900/60 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full p-6 text-left flex items-center justify-between font-medium text-sm text-white hover:bg-white/5 transition-colors"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-neutral-400" /> : <ChevronDown className="w-4 h-4 text-neutral-400" />}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-xs text-neutral-400 leading-relaxed border-t border-white/10 pt-4">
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
