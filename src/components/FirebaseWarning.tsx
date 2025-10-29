import { useEffect, useState } from 'react';
import { auth } from '@/services/firebase';
import { AlertCircle, X } from 'lucide-react';

const FirebaseWarning = () => {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Check if Firebase is initialized
    const checkFirebase = () => {
      if (!auth) {
        setShow(true);
      }
    };

    // Check after a small delay to avoid flickering
    const timer = setTimeout(checkFirebase, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  if (!show || dismissed) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-yellow-500 text-black p-3 shadow-lg">
      <div className="container-custom flex items-center justify-between">
        <div className="flex items-center gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <div>
            <p className="font-semibold">
              ⚠️ Firebase chưa được cấu hình
            </p>
            <p className="text-sm">
              Một số tính năng sẽ không hoạt động. Vui lòng xem{' '}
              <a 
                href="/FIREBASE_SETUP_URGENT.md" 
                target="_blank"
                className="underline font-semibold hover:text-yellow-900"
              >
                FIREBASE_SETUP_URGENT.md
              </a>
              {' '}để setup.
            </p>
          </div>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="p-1 hover:bg-yellow-600 rounded transition-colors"
          aria-label="Đóng"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default FirebaseWarning;
