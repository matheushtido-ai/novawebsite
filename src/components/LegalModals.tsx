import React from 'react';
import { X } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <h3 className="text-lg font-bold text-[#06284B] font-display">
            {type === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-200/60 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="px-6 py-6 overflow-y-auto space-y-4 text-sm text-slate-600 leading-relaxed">
          {type === 'privacy' ? (
            <>
              <p className="font-medium text-slate-800">
                Effective Date: November 2026
              </p>
              <p>
                At NOVA Facility Solutions ("we", "our", or "us"), we value your privacy. This policy outlines how we handle information submitted through our website and quote request inquiries.
              </p>
              <h4 className="font-bold text-[#06284B] pt-2">1. Information We Collect</h4>
              <p>
                When you request a quote or contact us, we collect information you voluntarily provide, including your name, company name, email address, phone number, property location, approximate square footage, and project notes.
              </p>
              <h4 className="font-bold text-[#06284B] pt-2">2. How We Use Your Information</h4>
              <p>
                We use this information exclusively to evaluate cleaning requirements, deliver customized proposals, coordinate cleaning schedules, and communicate regarding requested services. We never sell, rent, or trade your contact information to third parties.
              </p>
              <h4 className="font-bold text-[#06284B] pt-2">3. Data Security & Storage</h4>
              <p>
                We implement appropriate commercial safeguards to protect information submitted against unauthorized access, disclosure, or alteration.
              </p>
              <h4 className="font-bold text-[#06284B] pt-2">4. Contact Us</h4>
              <p>
                If you have questions regarding this privacy policy or our data practices, please contact us using the official contact information published on this website.
              </p>
            </>
          ) : (
            <>
              <p className="font-medium text-slate-800">
                Effective Date: November 2026
              </p>
              <p>
                Welcome to the NOVA Facility Solutions website. By accessing our site or requesting services, you agree to the following terms and conditions.
              </p>
              <h4 className="font-bold text-[#06284B] pt-2">1. Service Scope & Proposals</h4>
              <p>
                All cleaning proposals, commercial contracts, turnover schedules, and post-construction estimates are subject to agreed written project scope and service agreements. Initial web form estimates are non-binding until confirmed by NOVA Facility Solutions.
              </p>
              <h4 className="font-bold text-[#06284B] pt-2">2. Service Areas & Availability</h4>
              <p>
                Primary service areas include Portsmouth, Newport, and Middletown, Rhode Island. Additional locations such as Jamestown and Tiverton are subject to scheduling availability and written confirmation.
              </p>
              <h4 className="font-bold text-[#06284B] pt-2">3. Insurance & Commercial Accountability</h4>
              <p>
                NOVA Facility Solutions is a registered commercial business carrying commercial business insurance. Specific certificates of insurance (COI) can be furnished to property managers and commercial clients upon request.
              </p>
              <h4 className="font-bold text-[#06284B] pt-2">4. Revisions & Updates</h4>
              <p>
                We reserve the right to modify these terms as service capabilities or operational requirements evolve.
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#06284B] hover:bg-[#103A63] rounded-md transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
