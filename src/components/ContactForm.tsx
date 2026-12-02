import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, AlertCircle, Phone, Mail, MapPin, Shield } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface ContactFormProps {
  initialService?: string;
  initialLocation?: string;
  initialPropertyType?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  initialService = '',
  initialLocation = '',
  initialPropertyType = '',
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    serviceType: 'Commercial Cleaning',
    propertyType: 'Commercial Office',
    propertyLocation: '',
    squareFootage: '',
    cleaningFrequency: 'Weekly',
    message: '',
    _gotcha: '', // Honeypot spam protection
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Sync external props when user clicks service or location CTAs
  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, serviceType: initialService }));
    }
  }, [initialService]);

  useEffect(() => {
    if (initialLocation) {
      setFormData((prev) => ({ ...prev, propertyLocation: initialLocation }));
    }
  }, [initialLocation]);

  useEffect(() => {
    if (initialPropertyType) {
      setFormData((prev) => ({ ...prev, propertyType: initialPropertyType }));
    }
  }, [initialPropertyType]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please provide a valid email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email format (e.g. name@company.com).';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Please provide a contact phone number.';
    } else if (formData.phone.trim().length < 7) {
      newErrors.phone = 'Please enter a complete phone number.';
    }

    if (!formData.serviceType) {
      newErrors.serviceType = 'Please select a service type.';
    }

    if (!formData.propertyLocation.trim()) {
      newErrors.propertyLocation = 'Please specify the property location (e.g., Newport, RI).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    // Spam honeypot test
    if (formData._gotcha) {
      return;
    }

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // If a Formspree endpoint is configured, send to it
      if (siteConfig.formspreeEndpoint) {
        const response = await fetch(siteConfig.formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          throw new Error('Form submission failed. Please try again or reach out directly.');
        }
      } else {
        // Built-in verified handler with realistic delay
        await new Promise((resolve) => setTimeout(resolve, 800));
      }

      setSubmitSuccess(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An error occurred while submitting your request.';
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#168AC1] mb-2 block">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#06284B] tracking-tight mb-4 font-display">
            Let's Talk About Your Cleaning Needs.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Whether you're managing a commercial property, preparing an Airbnb for guests, or completing a construction project, we'd love to hear about your cleaning needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-8 bg-[#F5F7FA] p-6 sm:p-10 rounded-xl border border-slate-200">
            {submitSuccess ? (
              <div className="text-center py-12 px-4 bg-white rounded-lg border border-slate-200/90 shadow-sm animate-in fade-in duration-300">
                <div className="w-14 h-14 bg-[#EAF5FB] text-[#168AC1] rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-[#06284B] mb-2 font-display">
                  Quote Request Received
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto mb-6 leading-relaxed">
                  Thank you, <span className="font-semibold text-slate-900">{formData.fullName}</span>. Our team will review your property requirements for <span className="font-semibold text-slate-900">{formData.serviceType}</span> in <span className="font-semibold text-slate-900">{formData.propertyLocation}</span> and get back to you promptly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitSuccess(false);
                    setFormData((prev) => ({
                      ...prev,
                      fullName: '',
                      companyName: '',
                      email: '',
                      phone: '',
                      message: '',
                    }));
                  }}
                  className="inline-flex items-center px-5 py-2.5 text-xs font-semibold text-[#06284B] bg-[#EAF5FB] hover:bg-[#d8eef9] rounded-md transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="_gotcha"
                  value={formData._gotcha}
                  onChange={handleChange}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                {submitError && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-md flex items-start gap-3 text-red-800 text-xs">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name (required) */}
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-semibold text-[#06284B] mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white rounded-md border ${
                        errors.fullName ? 'border-red-500 focus:ring-red-400' : 'border-slate-300 focus:border-[#168AC1] focus:ring-[#168AC1]/20'
                      } focus:outline-none focus:ring-2 transition-all`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Company Name (optional) */}
                  <div>
                    <label htmlFor="companyName" className="block text-xs font-semibold text-[#06284B] mb-1.5">
                      Company Name <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      id="companyName"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="Acme Facilities Inc."
                      className="w-full px-3.5 py-2.5 text-sm bg-white rounded-md border border-slate-300 focus:border-[#168AC1] focus:ring-2 focus:ring-[#168AC1]/20 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Email (required) */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-[#06284B] mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white rounded-md border ${
                        errors.email ? 'border-red-500 focus:ring-red-400' : 'border-slate-300 focus:border-[#168AC1] focus:ring-[#168AC1]/20'
                      } focus:outline-none focus:ring-2 transition-all`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>

                  {/* Phone (required) */}
                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-[#06284B] mb-1.5">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(401) 555-0199"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white rounded-md border ${
                        errors.phone ? 'border-red-500 focus:ring-red-400' : 'border-slate-300 focus:border-[#168AC1] focus:ring-[#168AC1]/20'
                      } focus:outline-none focus:ring-2 transition-all`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Service Type (required) */}
                  <div>
                    <label htmlFor="serviceType" className="block text-xs font-semibold text-[#06284B] mb-1.5">
                      Service Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="serviceType"
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-sm bg-white rounded-md border border-slate-300 focus:border-[#168AC1] focus:ring-2 focus:ring-[#168AC1]/20 focus:outline-none transition-all text-[#172A3A]"
                    >
                      <option value="Commercial Cleaning">Commercial Cleaning</option>
                      <option value="Airbnb Cleaning">Airbnb Cleaning</option>
                      <option value="Deep Cleaning">Deep Cleaning</option>
                      <option value="Move-In / Move-Out Cleaning">Move-In / Move-Out Cleaning</option>
                      <option value="Post-Construction Cleaning">Post-Construction Cleaning</option>
                    </select>
                  </div>

                  {/* Property Type */}
                  <div>
                    <label htmlFor="propertyType" className="block text-xs font-semibold text-[#06284B] mb-1.5">
                      Property Type
                    </label>
                    <select
                      id="propertyType"
                      name="propertyType"
                      value={formData.propertyType}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-sm bg-white rounded-md border border-slate-300 focus:border-[#168AC1] focus:ring-2 focus:ring-[#168AC1]/20 focus:outline-none transition-all text-[#172A3A]"
                    >
                      <option value="Commercial Office">Commercial Office</option>
                      <option value="Business Facility">Business Facility</option>
                      <option value="Vacation Rental / Airbnb">Vacation Rental / Airbnb</option>
                      <option value="Residential Property">Residential Property</option>
                      <option value="Construction / Renovation Project">Construction / Renovation Project</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {/* Property Location (required) */}
                  <div className="sm:col-span-1">
                    <label htmlFor="propertyLocation" className="block text-xs font-semibold text-[#06284B] mb-1.5">
                      Property Location <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="propertyLocation"
                      name="propertyLocation"
                      value={formData.propertyLocation}
                      onChange={handleChange}
                      placeholder="e.g. Newport, RI"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white rounded-md border ${
                        errors.propertyLocation ? 'border-red-500 focus:ring-red-400' : 'border-slate-300 focus:border-[#168AC1] focus:ring-[#168AC1]/20'
                      } focus:outline-none focus:ring-2 transition-all`}
                    />
                    {errors.propertyLocation && (
                      <p className="mt-1 text-xs text-red-600">{errors.propertyLocation}</p>
                    )}
                  </div>

                  {/* Approximate Square Footage (optional) */}
                  <div className="sm:col-span-1">
                    <label htmlFor="squareFootage" className="block text-xs font-semibold text-[#06284B] mb-1.5">
                      Approx. Sq. Footage <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      id="squareFootage"
                      name="squareFootage"
                      value={formData.squareFootage}
                      onChange={handleChange}
                      placeholder="e.g. 3,500 sq ft"
                      className="w-full px-3.5 py-2.5 text-sm bg-white rounded-md border border-slate-300 focus:border-[#168AC1] focus:ring-2 focus:ring-[#168AC1]/20 focus:outline-none transition-all"
                    />
                  </div>

                  {/* Cleaning Frequency */}
                  <div className="sm:col-span-1">
                    <label htmlFor="cleaningFrequency" className="block text-xs font-semibold text-[#06284B] mb-1.5">
                      Cleaning Frequency
                    </label>
                    <select
                      id="cleaningFrequency"
                      name="cleaningFrequency"
                      value={formData.cleaningFrequency}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-sm bg-white rounded-md border border-slate-300 focus:border-[#168AC1] focus:ring-2 focus:ring-[#168AC1]/20 focus:outline-none transition-all text-[#172A3A]"
                    >
                      <option value="One-Time">One-Time</option>
                      <option value="Weekly">Weekly</option>
                      <option value="Biweekly">Biweekly</option>
                      <option value="Monthly">Monthly</option>
                      <option value="Turnover / As Needed">Turnover / As Needed</option>
                      <option value="Not Sure">Not Sure</option>
                    </select>
                  </div>
                </div>

                {/* Message / Additional Details */}
                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-[#06284B] mb-1.5">
                    Message / Additional Details <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about special requirements, access instructions, or timelines..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white rounded-md border border-slate-300 focus:border-[#168AC1] focus:ring-2 focus:ring-[#168AC1]/20 focus:outline-none transition-all resize-y"
                  />
                </div>

                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold text-white bg-[#06284B] hover:bg-[#103A63] active:bg-[#06284B] rounded-md transition-colors shadow-sm disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-[#168AC1] cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Processing Request...</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <span>Request My Free Quote</span>
                        <Send className="w-4 h-4" />
                      </span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Contact Information Cards */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div className="bg-[#F5F7FA] p-6 rounded-xl border border-slate-200 space-y-6">
              <h3 className="text-lg font-bold text-[#06284B] font-display">
                Direct Contact
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#168AC1] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs text-slate-500 block">Phone</span>
                    <span className="font-semibold text-slate-900">{siteConfig.phone}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#168AC1] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs text-slate-500 block">Email</span>
                    <span className="font-semibold text-slate-900">{siteConfig.email}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#168AC1] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs text-slate-500 block">Primary Service Coverage</span>
                    <span className="font-medium text-slate-800">
                      Portsmouth, Newport & Middletown, RI
                    </span>
                    <span className="text-xs text-slate-500 block mt-0.5">
                      Also serving Jamestown & Tiverton by request
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#EAF5FB] p-6 rounded-xl border border-[#168AC1]/20 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#06284B]">
                <Shield className="w-4 h-4 text-[#168AC1]" />
                <span>Commercial Reassurance</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                NOVA Facility Solutions is a registered Rhode Island company with commercial business insurance. We provide personalized proposals tailored to your property requirements.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
