// PWA Service Worker Registration
export const registerServiceWorker = () => {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker
                .register('/service-worker.js')
                .then((registration) => {
                    console.log('SW registered:', registration);
                })
                .catch((error) => {
                    console.log('SW registration failed:', error);
                });
        });
    }
};

// PWA Install Prompt Handler
let deferredPrompt = null;

export const setupInstallPrompt = (callback) => {
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        if (callback) callback(true);
    });

    window.addEventListener('appinstalled', () => {
        deferredPrompt = null;
        if (callback) callback(false);
    });
};

export const triggerInstall = async () => {
    if (!deferredPrompt) {
        return false;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    deferredPrompt = null;

    return outcome === 'accepted';
};

export const isInstalled = () => {
    return window.matchMedia('(display-mode: standalone)').matches ||
        window.navigator.standalone === true;
};
