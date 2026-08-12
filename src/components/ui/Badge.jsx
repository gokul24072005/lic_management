import React from 'react';

const variantMap = {
  // Lead Status
  'New':        'bg-blue-100 text-blue-800',
  'Interested': 'bg-yellow-100 text-yellow-800',
  'In-Progress':'bg-purple-100 text-purple-800',
  'Converted':  'bg-green-100 text-green-800',
  // Deal Stage
  'Proposal Submitted':  'bg-blue-100 text-blue-800',
  'Medical Verification':'bg-orange-100 text-orange-800',
  'Premium Paid':        'bg-purple-100 text-purple-800',
  'Policy Bond Issued':  'bg-green-100 text-green-800',
  // Designation
  'MCA':    'bg-navy-100 text-navy-900 border border-navy-200',
  'BM Club':'bg-amber-100 text-amber-800',
  'ZM Club':'bg-teal-100 text-teal-800',
  'Direct': 'bg-gray-100 text-gray-700',
  // MCA Status
  'Active':  'bg-green-100 text-green-800',
  'At Risk': 'bg-red-100 text-red-800',
  'N/A':     'bg-gray-100 text-gray-500',
};

export default function Badge({ label, className = '' }) {
  const base = variantMap[label] || 'bg-gray-100 text-gray-700';
  return (
    <span className={`badge ${base} ${className}`}>{label}</span>
  );
}
