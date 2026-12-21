import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useMediaQuery } from '@/hooks/useMediaQuery';

/**
 * Editorial luxury button / route link with subtle desktop-only magnetic attraction
 * and refined gold sweep border transition.
 */
export function MagneticButton({
  to,
  href,
  onClick,
  type = 'button',
  variant = 'gold',
  children,
  className = '',
  disabled = false,
  ariaLabel,
  ...rest
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const isDesktopPointer = useMediaQuery('(hover: hover) and (pointer: fine)');

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !isDesktopPointer || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  const variantStyles = {
    gold: 'bg-[#BF9959] text-[#082D22] border border-[#BF9959] hover:bg-[#D8BA82] hover:border-[#D8BA82]',
    outlineGold:
      'bg-transparent text-[#FAF6ED] border border-[#BF9959]/75 hover:bg-[#BF9959]/15 hover:border-[#D8BA82]',
    forest:
      'bg-[#123E32] text-[#FAF6ED] border border-[#123E32] hover:bg-[#082D22] hover:border-[#082D22]',
    outlineForest:
      'bg-transparent text-[#123E32] border border-[#123E32]/45 hover:bg-[#123E32] hover:text-[#FAF6ED] hover:border-[#123E32]',
    ivory:
      'bg-[#FAF6ED] text-[#082D22] border border-[#FAF6ED] hover:bg-[#F3ECDC]',
  };

  const baseClasses = `group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-[13px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 select-none ${
    variantStyles[variant] || variantStyles.gold
  } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`;

  const motionProps = {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    animate: prefersReducedMotion ? undefined : { x: offset.x, y: offset.y },
    transition: { type: 'spring', stiffness: 280, damping: 22, mass: 0.4 },
  };

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link to={to} className={baseClasses} aria-label={ariaLabel} {...rest}>
          {children}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <a href={href} className={baseClasses} aria-label={ariaLabel} {...rest}>
          {children}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      aria-label={ariaLabel}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
