import React from 'react';
import { CheckCircle2, PencilLine, Trash2, AlertCircle, X } from 'lucide-react';

const TOAST_STYLES = {
  create: {
    icon: CheckCircle2,
    border: 'border-emerald-400/40',
    bg: 'bg-slate-900/95',
    iconBox: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
    bar: 'bg-emerald-400',
  },
  update: {
    icon: PencilLine,
    border: 'border-sky-400/40',
    bg: 'bg-slate-900/95',
    iconBox: 'bg-sky-500/20 text-sky-300 border-sky-400/30',
    bar: 'bg-sky-400',
  },
  delete: {
    icon: Trash2,
    border: 'border-rose-400/40',
    bg: 'bg-slate-900/95',
    iconBox: 'bg-rose-500/20 text-rose-300 border-rose-400/30',
    bar: 'bg-rose-400',
  },
  error: {
    icon: AlertCircle,
    border: 'border-amber-400/40',
    bg: 'bg-slate-900/95',
    iconBox: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
    bar: 'bg-amber-400',
  },
};

export default function TopRightToasts({ toasts, onRemove }) {
  if (!toasts.length) return null;

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-3 w-full max-w-sm pointer-events-none">
      {toasts.map((toast) => {
        const style = TOAST_STYLES[toast.type] || TOAST_STYLES.update;
        const Icon = style.icon;

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto relative overflow-hidden rounded-2xl border ${style.border} ${style.bg} backdrop-blur-xl shadow-2xl shadow-sky-950/60 p-4 animate-toast-in`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${style.iconBox}`}
              >
                <Icon className="w-5 h-5" />
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-white">
                  {toast.title}
                </h4>
                <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                  {toast.message}
                </p>
              </div>

              <button
                onClick={() => onRemove(toast.id)}
                className="text-slate-400 hover:text-white transition p-1 rounded-lg hover:bg-white/10"
                aria-label="Yopish"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
              <div className={`h-full ${style.bar} animate-toast-progress`} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
