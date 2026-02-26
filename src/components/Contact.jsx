import React from 'react';
import { Send, Building2, Mail, Phone } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
              Ready to hire <br/> <span className="text-blue-600">top talent?</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-slate-400 mb-8">
              Post your job listings to thousands of qualified candidates. Contact our sales team to get a custom plan for your organization.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: Building2, title: "Headquarters", text: "123 Tech Avenue, Silicon Valley, CA" },
                { icon: Mail, title: "Email Us", text: "admin@jobhai.com" },
                { icon: Phone, title: "Call Us", text: "+91 1234567889" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                   <div className="bg-blue-100 dark:bg-slate-800 p-3 rounded-full text-blue-600 dark:text-blue-400">
                     <item.icon size={24} />
                   </div>
                   <div>
                     <h4 className="font-bold text-gray-900 dark:text-white">{item.title}</h4>
                     <p className="text-gray-600 dark:text-slate-400">{item.text}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-slate-800">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Get in touch</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="First Name" className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-600 outline-none transition" />
                <input type="text" placeholder="Last Name" className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-600 outline-none transition" />
              </div>
              <input type="email" placeholder="Work Email" className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-600 outline-none transition" />
              <textarea rows="4" placeholder="Message..." className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-600 outline-none transition"></textarea>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg transition flex items-center justify-center gap-2">
                Send Message
                <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;