'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import type { Entity } from '@/lib/data';

export default function EntityModal({ entity, onClose }: { entity: Entity | null; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = entity ? 'hidden' : '';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [entity, onClose]);

  const Row = ({ label, value }: { label: string; value: string }) => (
    <div>
      <dt className="font-display text-[.72rem] tracking-[2px] text-cyan uppercase mb-1.5">{label}</dt>
      <dd className="text-stellar/78 text-[.98rem]">{value}</dd>
    </div>
  );

  return (
    <AnimatePresence>
      {entity && (
        <motion.div className="fixed inset-0 z-[200] bg-void/80 backdrop-blur-md flex items-start justify-center p-[5vh_4vw] overflow-y-auto"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div className="glass rounded-[22px] max-w-2xl w-full p-8 md:p-11 relative border-cyan/30 shadow-[0_0_80px_rgba(45,108,255,.3)]"
            initial={{ scale: 0.94, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.94, y: 20 }} onClick={(e) => e.stopPropagation()}>
            <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 w-9 h-9 rounded-full glass text-stellar hover:text-gold hover:border-gold transition">✕</button>
            <span className="font-mono text-gold text-[.72rem] tracking-[3px] uppercase">{entity.ty}</span>
            <h3 className="font-display text-2xl md:text-3xl mt-1 mb-6 flex items-center gap-3">
              <span>{entity.icon}</span>{entity.t}
            </h3>
            <dl className="grid gap-5">
              <Row label="Definition" value={entity.d} />
              <Row label="Formation / Nature" value={entity.f} />
              <Row label="Key Properties" value={entity.p} />
              <Row label="Scientific Significance" value={entity.s} />
            </dl>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
