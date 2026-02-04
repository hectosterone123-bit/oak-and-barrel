import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, Users, Check } from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { timeSlots, partySizes } from '../../data/restaurantData';
import Button from './Button';

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  partySize: '',
  specialRequests: '',
};

export default function ReservationModal() {
  const { isReservationModalOpen, closeReservationModal } = useModal();
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isReservationModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isReservationModalOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    if (isReservationModalOpen) {
      window.addEventListener('keydown', handleEscape);
    }
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isReservationModalOpen]);

  const handleClose = () => {
    closeReservationModal();
    setTimeout(() => {
      setFormData(initialFormData);
      setErrors({});
      setIsSuccess(false);
    }, 300);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\d\s\-()+ ]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = 'Please select a future date';
      }
    }

    if (!formData.time) {
      newErrors.time = 'Time is required';
    }

    if (!formData.partySize) {
      newErrors.partySize = 'Party size is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 60);
    return maxDate.toISOString().split('T')[0];
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const modalContent = (
    <AnimatePresence>
      {isReservationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-dark/70 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-light rounded-2xl shadow-2xl"
          >
            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 text-dark/60 hover:text-dark transition-colors rounded-full hover:bg-dark/5"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>

            {/* Content */}
            <div className="p-6 md:p-8">
              {isSuccess ? (
                <SuccessMessage
                  formData={formData}
                  formatDate={formatDate}
                  onClose={handleClose}
                />
              ) : (
                <>
                  {/* Header */}
                  <div className="text-center mb-6">
                    <h2 className="font-heading text-2xl md:text-3xl font-bold text-dark mb-2">
                      Reserve Your Table
                    </h2>
                    <p className="text-dark/60">
                      Join us at Oak and the Barrel
                    </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-dark mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className={`w-full px-4 py-3 rounded-lg border ${
                          errors.name ? 'border-red-500' : 'border-dark/20'
                        } focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors`}
                      />
                      {errors.name && (
                        <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-dark mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className={`w-full px-4 py-3 rounded-lg border ${
                          errors.email ? 'border-red-500' : 'border-dark/20'
                        } focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors`}
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-dark mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(555) 123-4567"
                        className={`w-full px-4 py-3 rounded-lg border ${
                          errors.phone ? 'border-red-500' : 'border-dark/20'
                        } focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors`}
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                      )}
                    </div>

                    {/* Date and Time Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Date */}
                      <div>
                        <label htmlFor="date" className="block text-sm font-medium text-dark mb-1">
                          <Calendar size={16} className="inline mr-1" />
                          Date *
                        </label>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          min={getMinDate()}
                          max={getMaxDate()}
                          className={`w-full px-4 py-3 rounded-lg border ${
                            errors.date ? 'border-red-500' : 'border-dark/20'
                          } focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors`}
                        />
                        {errors.date && (
                          <p className="text-red-500 text-sm mt-1">{errors.date}</p>
                        )}
                      </div>

                      {/* Time */}
                      <div>
                        <label htmlFor="time" className="block text-sm font-medium text-dark mb-1">
                          <Clock size={16} className="inline mr-1" />
                          Time *
                        </label>
                        <select
                          id="time"
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-lg border ${
                            errors.time ? 'border-red-500' : 'border-dark/20'
                          } focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors bg-white`}
                        >
                          <option value="">Select time</option>
                          {timeSlots.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                        {errors.time && (
                          <p className="text-red-500 text-sm mt-1">{errors.time}</p>
                        )}
                      </div>
                    </div>

                    {/* Party Size */}
                    <div>
                      <label htmlFor="partySize" className="block text-sm font-medium text-dark mb-1">
                        <Users size={16} className="inline mr-1" />
                        Party Size *
                      </label>
                      <select
                        id="partySize"
                        name="partySize"
                        value={formData.partySize}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border ${
                          errors.partySize ? 'border-red-500' : 'border-dark/20'
                        } focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors bg-white`}
                      >
                        <option value="">Select party size</option>
                        {partySizes.map((size) => (
                          <option key={size.value} value={size.value}>
                            {size.label}
                          </option>
                        ))}
                      </select>
                      {errors.partySize && (
                        <p className="text-red-500 text-sm mt-1">{errors.partySize}</p>
                      )}
                    </div>

                    {/* Special Requests */}
                    <div>
                      <label htmlFor="specialRequests" className="block text-sm font-medium text-dark mb-1">
                        Special Requests (Optional)
                      </label>
                      <textarea
                        id="specialRequests"
                        name="specialRequests"
                        value={formData.specialRequests}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Any dietary restrictions, special occasions, or seating preferences?"
                        className="w-full px-4 py-3 rounded-lg border border-dark/20 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors resize-none"
                      />
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        className="flex-1"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Confirming...' : 'Confirm Reservation'}
                      </Button>
                      <button
                        type="button"
                        onClick={handleClose}
                        className="px-6 py-3 text-dark/60 hover:text-dark transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
}

function SuccessMessage({ formData, formatDate, onClose }) {
  const partyLabel = partySizes.find((s) => s.value === formData.partySize)?.label || formData.partySize;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center py-8"
    >
      <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
        <Check className="w-8 h-8 text-accent" />
      </div>
      <h3 className="font-heading text-2xl font-bold text-dark mb-4">
        Reservation Confirmed!
      </h3>
      <p className="text-dark/70 mb-6">
        Thank you, <span className="font-semibold">{formData.name}</span>!
        <br />
        Your reservation for <span className="font-semibold">{partyLabel}</span> on{' '}
        <span className="font-semibold">{formatDate(formData.date)}</span> at{' '}
        <span className="font-semibold">{formData.time}</span> has been received.
        <br />
        <br />
        We'll send a confirmation to{' '}
        <span className="font-semibold">{formData.email}</span>.
      </p>
      <Button onClick={onClose} variant="primary" size="md">
        Close
      </Button>
    </motion.div>
  );
}
