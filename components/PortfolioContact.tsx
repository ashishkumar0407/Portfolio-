
'use client';

import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';

const PortfolioContact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init('gJTg8mwJSy3XhA99b');
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');
    
    try {
      // EmailJS credentials
      const serviceId = 'service_z4hznpr';
      const templateId = 'template_cptsw56';
      
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        email: 'ashishkumarthakur909@gmail.com', // This matches {{email}} in your template
        reply_to: formData.email
      };

      const response = await emailjs.send(serviceId, templateId, templateParams);
      console.log('Email sent successfully:', response);
      
      setMessageType('success');
      setSubmitMessage('✅ Thank you! Your message has been sent successfully. I\'ll get back to you soon!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error: any) {
      console.error('Email sending failed:', error);
      setMessageType('error');
      setSubmitMessage(`❌ Oops! Something went wrong: ${error?.text || 'Please try again or email me directly at ashishkumarthakur909@gmail.com'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Get In Touch</h2>
          <div className="w-20 h-1 bg-white/50 mx-auto mb-8"></div>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, exciting projects, or collaborating on innovative ideas. Let's connect!
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30">
              <h3 className="text-2xl font-bold text-white mb-6">Let's Connect</h3>
              
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-full mr-4">
                    <i className="ri-mail-line text-white text-xl" />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Email</p>
                    <p className="text-white font-medium">ashishkumarthakur909@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-full mr-4">
                    <i className="ri-phone-line text-white text-xl" />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Phone</p>
                    <p className="text-white font-medium">+91-7905292308</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-full mr-4">
                    <i className="ri-map-pin-line text-white text-xl" />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Location</p>
                    <p className="text-white font-medium">Ghaziabad NCR,India</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-full mr-4">
                    <i className="ri-graduation-cap-line text-white text-xl" />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">College</p>
                    <p className="text-white font-medium">ABES Engineering College Ghaziabad</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-white/20">
                <p className="text-white/60 text-sm mb-4">Follow me on social media</p>
                <div className="flex space-x-4">
                  <a href="https://github.com/ashishkumar0407" target="_blank" rel="noopener noreferrer" aria-label="Visit my GitHub profile" className="w-10 h-10 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full transition-all duration-300 cursor-pointer">
                    <i className="ri-github-fill text-white" />
                  </a>
                  <a href="https://linkedin.com/in/ashish-kumar-406245237" target="_blank" rel="noopener noreferrer" aria-label="Visit my LinkedIn profile" className="w-10 h-10 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full transition-all duration-300 cursor-pointer">
                    <i className="ri-linkedin-fill text-white" />
                  </a>
                  <a href="mailto:ashishkumar909@gmail.com" aria-label="Send me an email" className="w-10 h-10 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full transition-all duration-300 cursor-pointer">
                    <i className="ri-mail-fill text-white" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30">
            <h3 className="text-2xl font-bold text-white mb-6">Send Message</h3>
            
            <form id="portfolio-contact" onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300"
                />
              </div>
              
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300"
                />
              </div>
              
              <div>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300"
                />
              </div>
              
              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  required
                  maxLength={500}
                  rows={5}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 resize-none"
                />
                <div className="text-right text-white/40 text-xs mt-1">
                  {formData.message.length}/500
                </div>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-xl text-white font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
            
            {submitMessage && (
              <div className={`mt-4 p-4 rounded-xl text-sm border ${
                messageType === 'success' 
                  ? 'bg-green-500/20 border-green-500/30 text-green-100' 
                  : 'bg-red-500/20 border-red-500/30 text-red-100'
              }`}>
                {submitMessage}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioContact;
