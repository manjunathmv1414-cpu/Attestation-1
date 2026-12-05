import { useState, useEffect, type FormEvent } from 'react';
import { X, PhoneCall, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CONTACT_INFO, buildWhatsAppUrl } from '../data/consularData';

interface CallbackModalProps {
  open: boolean;
  onClose: () => void;
}

export function CallbackModal({ open, onClose }: CallbackModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [slot, setSlot] = useState('Within 30 minutes');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="callback-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-[#293241]/70 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-white rounded-xl border border-[#293241]/12 p-6 sm:p-8 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-medium text-[#3D5A80] mb-1">
                  Bangalore Advisory Desk
                </p>
                <h2
                  id="callback-modal-title"
                  className="font-serif text-2xl font-semibold text-[#293241]"
                >
                  Speak With a Documentation Specialist
                </h2>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close modal"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#293241]/60 hover:text-[#293241] hover:bg-[#293241]/5 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-4">
                <div className="flex items-center gap-3 text-[#3D5A80] mb-3">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <p className="font-semibold text-[#293241]">Callback Scheduled</p>
                </div>
                <p className="text-sm text-[#293241]/75 leading-relaxed mb-6">
                  Thank you, {name}. A specialist from our Bengaluru desk will reach out on{' '}
                  <span className="font-mono tabular-nums font-medium text-[#293241]">{phone}</span>{' '}
                  ({slot.toLowerCase()}).
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#3D5A80] hover:bg-[#293241] rounded-md transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    Call Desk Directly
                  </a>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-4 py-2.5 text-sm font-medium text-[#293241] border border-[#293241]/20 rounded-md hover:bg-[#293241]/5 transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <p className="text-sm text-[#293241]/70 leading-relaxed">
                  Request a callback from our Bengaluru team or call us directly at{' '}
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="font-mono tabular-nums font-medium text-[#3D5A80] underline underline-offset-4 hover:text-[#293241]"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                  .
                </p>

                <div>
                  <label
                    htmlFor="cb-name"
                    className="block text-xs font-semibold text-[#293241] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="cb-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Siddharth Rao"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#293241]/20 text-[#293241] placeholder:text-[#293241]/40 focus:outline-none focus:border-[#3D5A80] focus:ring-2 focus:ring-[#98C1D9]/40 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cb-phone"
                    className="block text-xs font-semibold text-[#293241] mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="cb-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98450 00000"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#293241]/20 text-[#293241] placeholder:text-[#293241]/40 focus:outline-none focus:border-[#3D5A80] focus:ring-2 focus:ring-[#98C1D9]/40 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cb-slot"
                    className="block text-xs font-semibold text-[#293241] mb-1.5"
                  >
                    Preferred Callback Window
                  </label>
                  <select
                    id="cb-slot"
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#293241]/20 bg-white text-[#293241] focus:outline-none focus:border-[#3D5A80] focus:ring-2 focus:ring-[#98C1D9]/40 transition-all"
                  >
                    <option value="Within 30 minutes">Within 30 minutes (Business Hours)</option>
                    <option value="Morning (9:30 AM – 12:30 PM IST)">
                      Morning (9:30 AM – 12:30 PM IST)
                    </option>
                    <option value="Afternoon (12:30 PM – 4:00 PM IST)">
                      Afternoon (12:30 PM – 4:00 PM IST)
                    </option>
                    <option value="Evening (4:00 PM – 6:30 PM IST)">
                      Evening (4:00 PM – 6:30 PM IST)
                    </option>
                  </select>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#C0392B]">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 px-5 text-sm font-semibold text-white bg-[#EE6C4D] hover:bg-[#D95B3D] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Request Callback
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Meridian Consular, I would like to speak with a documentation specialist.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center py-2.5 px-4 text-sm font-medium text-[#293241] border border-[#293241]/20 hover:bg-[#E0FBFC]/50 rounded-md transition-colors whitespace-nowrap"
                  >
                    WhatsApp Desk
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
