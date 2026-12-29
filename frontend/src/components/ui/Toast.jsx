import { useEffect } from "react";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  X,
} from "lucide-react";

const toastConfig = {
  success: {
    icon: CheckCircle2,
    iconColor: "text-emerald-600",
    progressColor: "bg-emerald-500",
    title: "Berhasil!",
  },
  error: {
    icon: XCircle,
    iconColor: "text-red-600",
    progressColor: "bg-red-500",
    title: "Terjadi Kesalahan",
  },
  warning: {
    icon: AlertTriangle,
    iconColor: "text-amber-500",
    progressColor: "bg-amber-500",
    title: "Perhatian",
  },
  info: {
    icon: Info,
    iconColor: "text-blue-600",
    progressColor: "bg-blue-500",
    title: "Informasi",
  },
};

function Toast({ toast, onClose }) {
  const config = toastConfig[toast.type] || toastConfig.success;
  const Icon = config.icon;
  const duration = toast.duration || 3000;

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(toast.id);
    }, duration);

    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, duration, onClose]);

  return (
    <div
      role="status"
      className="pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-2xl animate-[toastIn_0.3s_ease-out]"
    >
      <div className="flex items-start gap-3">
        <Icon
          size={25}
          className={`mt-0.5 shrink-0 ${config.iconColor}`}
        />

        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-gray-900">
            {config.title}
          </h3>

          <p className="mt-1 break-words text-sm leading-5 text-gray-600">
            {toast.message}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onClose(toast.id)}
          aria-label="Tutup notifikasi"
          className="rounded-lg p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
        >
          <X size={18} />
        </button>
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-full bg-gray-100">
        <div
          className={`h-full ${config.progressColor} animate-[toastProgress_3s_linear_forwards]`}
          style={{ animationDuration: `${duration}ms` }}
        />
      </div>
    </div>
  );
}

export default Toast;