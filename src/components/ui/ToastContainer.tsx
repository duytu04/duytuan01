import React from 'react';
import { useToastStore } from '../../store/toastStore';
import { ShieldCheck, ShieldAlert, AlertTriangle, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const icons = {
    success: <ShieldCheck size={20} className="text-success" />,
    danger: <ShieldAlert size={20} className="text-danger" />,
    warning: <AlertTriangle size={20} className="text-warning" />,
    default: <Info size={20} className="text-primary" />
};

const bgColors = {
    success: 'bg-success/10 border-success/20',
    danger: 'bg-danger/10 border-danger/20',
    warning: 'bg-warning/10 border-warning/20',
    default: 'bg-primary/10 border-primary/20'
};

const ToastContainer: React.FC = () => {
    const { toasts, removeToast } = useToastStore();

    return (
        <div className="fixed bottom-4 right-4 z-[9999] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
            <AnimatePresence>
                {toasts.map((toast) => (
                    <motion.div
                        key={toast.id}
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                        className={`pointer-events-auto flex items-start p-4 rounded-xl border backdrop-blur-md shadow-lg ${bgColors[toast.type]}`}
                    >
                        <div className="mr-3 mt-0.5">{icons[toast.type]}</div>
                        <div className="flex-1">
                            <h4 className="text-sm font-bold text-foreground">{toast.title}</h4>
                            {toast.description && <p className="text-xs text-default-500 mt-1">{toast.description}</p>}
                        </div>
                        <button onClick={() => removeToast(toast.id)} className="text-default-400 hover:text-foreground transition-colors ml-4">
                            <X size={16} />
                        </button>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default ToastContainer;
