import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';

export const Booking = () => {
  const [step, setStep] = useState(1);
  const [searchParams] = useSearchParams();
  const service = searchParams.get("service");

  return (
    <div className="pt-32 pb-20 px-6 md:px-12 bg-luxury-nude min-h-screen flex items-center justify-center">
      <div className="max-w-4xl w-full bg-white shadow-2xl flex flex-col md:flex-row overflow-hidden border border-luxury-bronze/10">
        {/* Left Side - Info */}
        <div className="md:w-1/3 bg-luxury-bronze text-luxury-nude p-12 flex flex-col justify-between">
          <div>
            <h2 className="font-serif text-4xl mb-6">Reserve Your Glow</h2>
            <p className="text-sm font-light leading-relaxed opacity-70">
              Please fill out the form to check availability for your special
              date. We will get back to you within 24 hours.
            </p>
          </div>
          <div className="space-y-4 text-xs uppercase tracking-widest opacity-50">
            <p>Mon - Sat: 9am - 7pm</p>
            <p>Studio: Manhattan, NY</p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex-1 p-12">
          <div className="flex mb-12 space-x-4">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-1 flex-1 transition-all duration-500 ${step >= s ? "bg-luxury-gold" : "bg-luxury-nude"}`}
              />
            ))}
          </div>

          <form className="space-y-8">
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-luxury-bronze/60">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="w-full border-b border-luxury-bronze/20 py-2 focus:border-luxury-gold outline-none transition-colors bg-transparent"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-luxury-bronze/60">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="w-full border-b border-luxury-bronze/20 py-2 focus:border-luxury-gold outline-none transition-colors bg-transparent"
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full bg-luxury-bronze text-luxury-nude py-4 text-xs uppercase tracking-widest hover:bg-luxury-gold transition-colors"
                >
                  Next Step
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-luxury-bronze/60">
                    Select Service
                  </label>
                  <select className="w-full border-b border-luxury-bronze/20 py-2 focus:border-luxury-gold outline-none transition-colors bg-transparent appearance-none">
                    <option value="Bridal Luxury" selected={service === '0' || service === 'Bridal Luxury'}>
                      Bridal Luxury
                    </option>
                    <option value="Editorial & Fashion"   selected={service === '1' || service === 'Editorial & Fashion'}>
                      Editorial & Fashion
                    </option>
                    <option value="Celebration Glam" selected={service === '2' || service === 'Celebration Glam'}>
                      Celebration Glam
                    </option>
                    <option value="Masterclasses" selected={service == '3'}>
                      Masterclasses
                    </option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-luxury-bronze/60">
                    Event Date
                  </label>
                  <input
                    type="date"
                    className="w-full border-b border-luxury-bronze/20 py-2 focus:border-luxury-gold outline-none transition-colors bg-transparent"
                  />
                </div>
                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 border border-luxury-bronze py-4 text-xs uppercase tracking-widest"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="flex-1 bg-luxury-bronze text-luxury-nude py-4 text-xs uppercase tracking-widest"
                  >
                    Final Step
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6 text-center"
              >
                <div className="w-20 h-20 bg-luxury-nude rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageSquare className="text-luxury-bronze" />
                </div>
                <h3 className="font-serif text-2xl text-luxury-bronze">
                  Almost there!
                </h3>
                <p className="text-sm text-luxury-bronze/60">
                  Your request is ready to be sent to TJ's studio.
                </p>
                <button
                  type="submit"
                  className="w-full bg-luxury-gold text-white py-4 text-xs uppercase tracking-widest hover:bg-luxury-bronze transition-colors"
                >
                  Send Inquiry
                </button>
              </motion.div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
