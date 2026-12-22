import React, { useEffect, useState } from 'react';
import { Download, Share, X } from 'lucide-react';

const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

const isIos = () =>
  /iphone|ipad|ipod/i.test(window.navigator.userAgent) && !window.MSStream;

export function InstallAppButton() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);
  const [showIosHelp, setShowIosHelp] = useState(false);

  useEffect(() => {
    if (isStandalone()) {
      setInstalled(true);
      return undefined;
    }
    const onBeforeInstall = (event) => {
      event.preventDefault();
      setDeferredPrompt(event);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (installed) return null;

  const ios = isIos();
  if (!deferredPrompt && !ios) return null;

  const handleClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
    } else {
      setShowIosHelp((v) => !v);
    }
  };

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-[60] flex flex-col items-start gap-2">
      {showIosHelp && (
        <div
          role="dialog"
          aria-label="Install on iPhone"
          className="max-w-[260px] bg-[#FAF6ED] text-[#082D22] border border-[#BF9959]/75 p-4 text-xs leading-relaxed shadow-xl"
        >
          <button
            type="button"
            onClick={() => setShowIosHelp(false)}
            aria-label="Close"
            className="float-right ml-2"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
          Tap <Share className="inline h-3.5 w-3.5 -mt-0.5" aria-hidden="true" /> Share in Safari,
          then choose <strong>Add to Home Screen</strong>.
        </div>
      )}
      <button
        type="button"
        onClick={handleClick}
        className="flex items-center gap-2.5 bg-[#082D22] text-[#FAF6ED] border border-[#BF9959]/75 px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_18px_38px_-10px_rgba(8,45,34,0.55)] hover:border-[#D8BA82] transition-colors min-h-[48px]"
      >
        <Download className="h-4 w-4 text-[#D8BA82]" aria-hidden="true" />
        <span className="text-[11px] font-medium uppercase tracking-[0.2em]">Install App</span>
      </button>
    </div>
  );
}
