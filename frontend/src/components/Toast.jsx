import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

const icons = { success: CheckCircle2, error: AlertCircle, info: Info };

export default function Toast({ message, onDismiss }) {
  if (!message) return null;
  const Icon = icons[message.type] || Info;

  return (
    <div className={`toast toast--${message.type || 'info'}`} role="status" aria-live="polite">
      <Icon size={19} aria-hidden="true" />
      <span>{message.text}</span>
      <button className="icon-button toast__close" onClick={onDismiss} aria-label="Fechar mensagem" type="button">
        <X size={17} />
      </button>
    </div>
  );
}
