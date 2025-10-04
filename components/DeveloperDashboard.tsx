
import React from 'react';
import { Property, VerificationStatus } from '../types';
import { ShieldCheckIcon, ClockIcon, CheckCircleIcon, XCircleIcon } from './icons';

interface DeveloperDashboardProps {
  properties: Property[];
  onUpdateVerification: (propertyId: string, status: VerificationStatus, reason?: string) => void;
  onBackToMap: () => void;
}

const statusConfig = {
    pending: { Icon: ClockIcon, text: 'Pending', className: 'bg-amber-500/20 text-amber-300' },
    verified: { Icon: CheckCircleIcon, text: 'Verified', className: 'bg-green-500/20 text-green-300' },
    rejected: { Icon: XCircleIcon, text: 'Rejected', className: 'bg-red-500/20 text-red-300' },
};

const DeveloperDashboard: React.FC<DeveloperDashboardProps> = ({ properties, onUpdateVerification, onBackToMap }) => {

  const handleReject = (propertyId: string) => {
    const reason = window.prompt("Please provide a reason for rejecting this property verification:");
    if (reason && reason.trim()) {
      onUpdateVerification(propertyId, 'rejected', reason.trim());
    } else if (reason !== null) { // prompt was not cancelled
      alert("A reason is required to reject a property.");
    }
  };
  
  return (
    <div className="absolute inset-0 pt-16 bg-slate-800 text-white z-20 overflow-y-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <ShieldCheckIcon className="h-8 w-8 text-amber-400" />
            Developer Dashboard
          </h1>
          <button 
            onClick={onBackToMap} 
            className="px-4 py-2 bg-sky-500 text-white font-semibold rounded-lg shadow-md hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-opacity-75 transition-colors duration-200"
          >
            Back to Map
          </button>
        </div>

        <div className="bg-slate-900/50 rounded-lg border border-slate-700 shadow-xl">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-slate-300">
                    <thead className="text-xs text-slate-400 uppercase bg-slate-800/50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Survey No.</th>
                            <th scope="col" className="px-6 py-3">Owner</th>
                            <th scope="col" className="px-6 py-3">Documents</th>
                            <th scope="col" className="px-6 py-3 text-center">Status</th>
                            <th scope="col" className="px-6 py-3 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {properties.map(prop => {
                            const config = statusConfig[prop.verificationStatus];
                            return (
                                <tr key={prop.id} className="bg-slate-900 border-b border-slate-700 hover:bg-slate-800/50">
                                    <th scope="row" className="px-6 py-4 font-medium text-white whitespace-nowrap">
                                        {prop.surveyNumber}
                                    </th>
                                    <td className="px-6 py-4">
                                        {prop.ownerName}
                                    </td>
                                    <td className="px-6 py-4 text-xs font-mono space-y-1">
                                       <div><span className="text-teal-400">{prop.saleDeedFile}</span></div>
                                       <div><span className="text-teal-400">{prop.taxReceiptFile}</span></div>
                                       <div><span className="text-teal-400">{prop.encumbranceCertificateFile}</span></div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <div className={`inline-flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-full ${config.className}`}>
                                            <config.Icon className="h-4 w-4" />
                                            <span>{config.text}</span>
                                        </div>
                                         {prop.verificationStatus === 'rejected' && prop.rejectionReason && (
                                            <p className="text-xs text-red-300 mt-1 truncate" title={prop.rejectionReason}>
                                                Reason: {prop.rejectionReason}
                                            </p>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        {prop.verificationStatus === 'pending' ? (
                                            <div className="flex justify-center gap-2">
                                                <button 
                                                    onClick={() => onUpdateVerification(prop.id, 'verified')}
                                                    className="font-medium text-green-500 hover:text-green-400 bg-green-500/10 hover:bg-green-500/20 px-3 py-1 rounded-md text-xs transition-colors"
                                                >
                                                    Verify
                                                </button>
                                                <button 
                                                    onClick={() => handleReject(prop.id)}
                                                    className="font-medium text-red-500 hover:text-red-400 bg-red-500/10 hover:bg-red-500/20 px-3 py-1 rounded-md text-xs transition-colors"
                                                >
                                                    Reject
                                                </button>
                                            </div>
                                        ) : (
                                            <span className="text-xs text-slate-500">No actions</span>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
             {properties.length === 0 && (
                <div className="text-center py-16 text-slate-400">
                    <p>No properties have been submitted for verification yet.</p>
                </div>
             )}
        </div>
      </div>
    </div>
  );
};

export default DeveloperDashboard;
