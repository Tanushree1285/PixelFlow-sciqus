'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function HelpPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [contactForm, setContactForm] = useState({ subject: '', message: '' });
  const [message, setMessage] = useState(null);

  const faqs = [
    { question: 'How do I get started with the platform?', answer: "Simply sign up for an account, complete your profile, and you'll have instant access to all features. Check out our getting started guide in the documentation section." },
    { question: 'What payment methods do you accept?', answer: 'We accept all major credit cards, PayPal, bank transfers, and cryptocurrencies. Visit our billing page for more details.' },
    { question: 'Can I cancel my subscription anytime?', answer: "Yes, you can cancel your subscription at any time without penalties. You'll continue to have access until the end of your billing period." },
    { question: 'Do you offer customer support?', answer: 'Absolutely! We offer 24/7 customer support via email, chat, and phone. Premium members get priority support.' },
    { question: 'How secure is my data?', answer: 'We use enterprise-grade encryption, regular security audits, and comply with GDPR and other data protection standards.' },
    { question: 'Can I upgrade or downgrade my plan?', answer: 'Yes, you can change your plan at any time. Changes take effect on your next billing date.' },
  ];

  const handleSupportLinkClick = (type) => {
    setMessage(`Redirecting to ${type}...`);
    setTimeout(() => setMessage(null), 2000);
  };

  const handleContactFormChange = (e) => {
    const { name, value } = e.target;
    setContactForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSendMessage = () => {
    if (!contactForm.subject.trim() || !contactForm.message.trim()) {
      setMessage('Please fill in all fields');
      setTimeout(() => setMessage(null), 3000);
      return;
    }
    setMessage("Message sent successfully! We'll get back to you within 24 hours.");
    setContactForm({ subject: '', message: '' });
    setTimeout(() => setMessage(null), 4000);
  };

  const inputClass = "w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:ring-2 focus:ring-stone-100 transition-all";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-800 mb-2">Help &amp; Support</h1>
        <p className="text-stone-400 text-sm sm:text-base">Find answers to common questions and get support</p>
      </div>

      {/* Toast */}
      {message && (
        <div className="bg-amber-50 border border-amber-200 text-amber-700 rounded-xl p-4 text-sm font-medium">
          {message}
        </div>
      )}

      {/* Support Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
        {[
          { icon: '📚', label: 'Documentation', sub: 'Browse our comprehensive guides and API docs', cta: 'Visit Docs' },
          { icon: '💬', label: 'Live Chat', sub: 'Chat with our support team in real-time', cta: 'Start Chat' },
          { icon: '📧', label: 'Email Support', sub: 'Reach us at support@example.com', cta: 'Send Email' },
        ].map((card) => (
          <button
            key={card.label}
            onClick={() => handleSupportLinkClick(card.label)}
            className="bg-white rounded-2xl p-6 border border-stone-200 text-center hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer"
          >
            <div className="w-12 h-12 bg-stone-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-stone-200 transition-colors">
              <span className="text-2xl">{card.icon}</span>
            </div>
            <h3 className="text-base font-semibold text-stone-800 mb-1">{card.label}</h3>
            <p className="text-stone-400 text-sm mb-4">{card.sub}</p>
            <span className="text-stone-600 group-hover:text-stone-800 font-medium text-sm transition-colors">{card.cta} →</span>
          </button>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200">
        <h2 className="text-xl font-semibold text-stone-800 mb-5">Frequently Asked Questions</h2>
        <div className="space-y-2">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-stone-100 rounded-xl overflow-hidden hover:border-stone-200 transition-colors duration-300"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                className="w-full px-5 py-4 flex items-center justify-between bg-stone-50 hover:bg-stone-100 transition-colors duration-300"
              >
                <span className="font-medium text-stone-700 text-left text-sm">{faq.question}</span>
                <ChevronDown
                  size={18}
                  className={`flex-shrink-0 ml-4 text-stone-400 transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`}
                />
              </button>
              {openFaq === index && (
                <div className="px-5 py-4 bg-white text-stone-500 text-sm leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Contact Form */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200">
        <h2 className="text-xl font-semibold text-stone-800 mb-5">Can&apos;t find what you need?</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-600 mb-1.5">Subject</label>
            <input
              type="text"
              name="subject"
              value={contactForm.subject}
              onChange={handleContactFormChange}
              placeholder="Describe your issue"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-600 mb-1.5">Message</label>
            <textarea
              name="message"
              value={contactForm.message}
              onChange={handleContactFormChange}
              placeholder="Tell us more details"
              rows="4"
              className={inputClass}
            />
          </div>
          <button
            onClick={handleSendMessage}
            className="px-6 py-2.5 bg-stone-800 text-white font-semibold rounded-xl hover:bg-stone-700 transition-colors duration-300"
          >
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
}
