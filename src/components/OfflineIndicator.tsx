import {WifiOff} from 'lucide-react';
import {useOnlineStatus} from '../hooks/usePWAInstall';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="border-b border-amber-300 bg-amber-50 px-4 py-2 text-center text-sm font-medium text-amber-950"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-center gap-2">
        <WifiOff className="h-4 w-4 shrink-0 text-amber-800" aria-hidden="true" />
        <span>Sem internet — usando informações salvas no aparelho.</span>
      </div>
    </div>
  );
}
