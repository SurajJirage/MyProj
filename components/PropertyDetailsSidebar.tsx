
import React from 'react';
import { Property } from '../types';
import { CloseIcon, ClockIcon, CheckCircleIcon, XCircleIcon } from './icons';

const DocumentRow = ({ label, fileName }: { label: string, fileName: string }) => (
    <div className="flex justify-between items-center text-sm py-2 border-b border-slate-700/50">
        <span className="text-slate-300">{label}</span>
        <span className="font-mono text-teal-400 bg-slate-800 px-2 py-1 rounded text-xs">{fileName}</span>
    </div>
);

const VerificationStatusDisplay = ({ status, reason }: { status: Property['verificationStatus'], reason?: string }) => {
    const statusConfig = {
        pending: {
            Icon: ClockIcon,
            text: 'Pending Verification',
            color: 'text-amber-400',
            bgColor: 'bg-amber-400/10'
        },
        verified: {
            Icon: CheckCircleIcon,
            text: 'Ownership Record Verified',
            color: 'text-green-400',
            bgColor: 'bg-green-400/10'
        },
        rejected: {
            Icon: XCircleIcon,
            text: 'Verification Rejected',
            color: 'text-red-400',
            bgColor: 'bg-red-400/10'
        }
    };

    const config = statusConfig[status];

    return (
        <div className={`p-4 rounded-lg ${config.bgColor}`}>
            <div className={`flex items-center gap-3 font-semibold ${config.color}`}>
                <config.Icon className="h-6 w-6" />
                <span>{config.text}</span>
            </div>
            {status === 'rejected' && reason && (
                <div className="mt-2 pl-9 text-sm text-red-300">
                    <p className="font-semibold">Reason:</p>
                    <p>{reason}</p>
                </div>
            )}
        </div>
    );
};

interface PropertyDetailsSidebarProps {
  property: Property | null;
  onClose: () => void;
}

const PropertyDetailsSidebar: React.FC<PropertyDetailsSidebarProps> = ({ property, onClose }) => {
  const isVisible = !!property;

  return (
    <div
      className={`absolute top-0 right-0 h-full w-full sm:w-96 bg-slate-900/80 backdrop-blur-sm z-30 transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-x-0' : 'translate-x-full'
      }`}
      aria-hidden={!isVisible}
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-details-heading"
    >
      <div className="flex flex-col h-full text-white border-l border-slate-700">
        {property && (
          <>
            <header className="flex items-center justify-between p-4 border-b border-slate-700 flex-shrink-0 gap-4">
              <h2 id="property-details-heading" className="text-xl font-bold text-sky-400">
                Land Record Details
              </h2>
               {property.isForSale && (
                <span className="ml-auto bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    For Sale
                </span>
              )}
              <button
                onClick={onClose}
                className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-700 transition-colors flex-shrink-0"
                aria-label="Close property details"
              >
                <CloseIcon className="h-6 w-6" />
              </button>
            </header>

            <div className="flex-grow p-6 space-y-6 overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <h3 className="text-sm font-medium text-slate-400">Market Value (₹)</h3>
                        <p className="text-2xl font-bold text-sky-300">₹{property.marketValue.toLocaleString('en-IN')}</p>
                    </div>
                     <div>
                        <h3 className="text-sm font-medium text-slate-400">Survey Number</h3>
                        <p className="text-2xl font-bold text-sky-300">{property.surveyNumber}</p>
                    </div>
                </div>

              <div>
                <h3 className="text-sm font-medium text-slate-400">Official Description</h3>
                <p className="text-slate-200 whitespace-pre-wrap leading-relaxed">{property.description}</p>
              </div>

              <div className="border-t border-slate-700 pt-6">
                <h3 className="text-sm font-medium text-slate-400">Ownership Information</h3>
                <div className="mt-2 space-y-2">
                  <div>
                    <span className="font-semibold text-slate-200">{property.ownerName}</span>
                  </div>
                  <div>
                    <span className="text-slate-300">{property.ownerContact}</span>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-slate-700 pt-6">
                <h3 className="text-sm font-medium text-slate-400">Submitted Documents</h3>
                <div className="mt-2 space-y-1">
                    <DocumentRow label="Sale Deed" fileName={property.saleDeedFile} />
                    <DocumentRow label="Tax Receipt" fileName={property.taxReceiptFile} />
                    <DocumentRow label="Encumbrance Certificate" fileName={property.encumbranceCertificateFile} />
                </div>
              </div>
            </div>
            
            <footer className="p-4 border-t border-slate-700 flex-shrink-0">
                 <VerificationStatusDisplay 
                    status={property.verificationStatus} 
                    reason={property.rejectionReason} 
                />
            </footer>
          </>
        )}
      </div>
    </div>
  );
};

export default PropertyDetailsSidebar;
