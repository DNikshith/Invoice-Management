import React, { useEffect, useState } from 'react';

export default function Snackbar({ open, message, duration = 2500, onClose }) {
  const [show, setShow] = useState(open);
  useEffect(() => {
    setShow(open);
    if (open) {
      const id = setTimeout(() => { setShow(false); onClose?.(); }, duration);
      return () => clearTimeout(id);
    }
  }, [open, duration, onClose]);

  return (
    <div
      style={{
        position: 'fixed',
        left: '50%',
        bottom: show ? 30 : -100,
        transform: 'translateX(-50%)',
        transition: 'all .25s ease',
        background: '#10b981',
        color: '#fff',
        padding: '12px 18px',
        borderRadius: 10,
        boxShadow: '0 8px 18px rgba(0,0,0,.12)',
        zIndex: 9999,
        fontWeight: 600
      }}
      role="status"
      aria-live="polite"
    >
      {message}
    </div>
  );
}
    