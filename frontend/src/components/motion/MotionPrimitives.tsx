'use client';

import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * SpatialReveal — smooth 3D Z-depth + perspective fly-in reveal on scroll.
 * Glides subtly into settled horizontal position without flickering or jarring jumps.
 */
export function RevealBlock({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const initialX = direction === 'left' ? -28 : direction === 'right' ? 28 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, x: initialX, rotateX: 8, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, x: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * GsapStaggerGroup — 3D spatial flying arrival for card grids.
 * Children fly cleanly from outer X offsets, 3D tilt (rotateX/Y), and Z-depth into calm symmetry.
 */
export function GsapStaggerGroup({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const groupRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = groupRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const items = Array.from(el.children) as HTMLElement[];
      if (items.length === 0) return;

      gsap.fromTo(
        items,
        {
          opacity: 0,
          y: 36,
          x: (i: number) => (i % 2 === 0 ? -18 : 18),
          rotationX: 12,
          rotationY: (i: number) => (i % 2 === 0 ? 7 : -7),
          scale: 0.94,
          transformPerspective: 1100,
        },
        {
          opacity: 1,
          y: 0,
          x: 0,
          rotationX: 0,
          rotationY: 0,
          scale: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={groupRef} className={`perspective-stage ${className}`}>
      {children}
    </div>
  );
}

/**
 * ClayTiltSurface — subtle cursor-tracked 3D physical tilt so clay devices feel tactile on hover.
 */
export function ClayTiltSurface({
  children,
  className = '',
  intensity = 5,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) {
  const reduced = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothX = useSpring(rotateX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(rotateY, { stiffness: 220, damping: 24 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * intensity);
    rotateY.set(px * intensity);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        reduced
          ? undefined
          : {
              transformPerspective: 1100,
              rotateX: smoothX,
              rotateY: smoothY,
              transformStyle: 'preserve-3d',
            }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
