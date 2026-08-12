import React, { useEffect } from 'react';
import { CheckCircle, Info, AlertCircle, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const borderMap = {
  success: 'border-green-400',
  error:   'border-red-400',
  info:    'border-blue-400',
};

function Toast({ id, message, type = 'success' }) {
  const { removeToast } = useApp();

  useEffect(() => {
    const t = setTimeout(() => removeToast(id), 4000);
    return () => clearTimeout(t);
  }, [id, removeToast]);

  const IconComp =
    type === 'success' ? CheckCircle :
    type === 'error'   ? AlertCircle :
    Info;

  const iconColor =
    type === 'success' ? 'text-green-500' :
    type === 'error'   ? 'text-red-500'   :
    'text-blue-500';

  return (
    <div
      className={`flex items-center gap-3 bg-white rounded-xl shadow-xl border-l-4 ${borderMap[type] ?? 'border-gray-300'} px-4 py-3 w-72 sm:min-w-72 cursor-pointer animate-slide-in`}
      onClick={() => removeToast(id)}
    >
      <IconComp className={`w-5 h-5 flex-shrink-0 ${iconColor}`} />
      <p className="text-sm font-medium text-gray-800 flex-1 pr-1">{message}</p>
      <button
        onClick={(e) => { e.stopPropagation(); removeToast(id); }}
        className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export default function ToastContainer() {
  const { toasts } = useApp();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map(t => (
        <div key={t.id} className="pointer-events-auto">
          <Toast id={t.id} message={t.message} type={t.type} />
        </div>
      ))}
    </div>
  );
}
