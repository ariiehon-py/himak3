import { useEffect, type ReactNode, type RefObject } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, type HTMLMotionProps } from 'motion/react';

gsap.registerPlugin(ScrollTrigger);

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const CARD_SPRING = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 26,
  mass: 0.75,
};

export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface MotionCardProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  hoverLift?: number;
  noReveal?: boolean;
}

export function MotionCard({
  children,
  className = '',
  delay = 0,
  hoverLift = -4,
  noReveal = false,
  ...rest
}: MotionCardProps) {
  return (
    <motion.div
      initial={noReveal ? false : { opacity: 0, y: 22 }}
      whileInView={noReveal ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, delay, ease: EDITORIAL_EASE }}
      whileHover={hoverLift !== 0 ? { y: hoverLift, transition: CARD_SPRING } : undefined}
      whileTap={hoverLift !== 0 ? { scale: 0.99 } : undefined}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function MotionStagger({
  children,
  className = '',
  staggerDelay = 0.055,
}: {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MotionStaggerItem({
  children,
  className = '',
  hoverLift = -4,
}: {
  children: ReactNode;
  className?: string;
  hoverLift?: number;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.48, ease: EDITORIAL_EASE },
        },
      }}
      whileHover={hoverLift !== 0 ? { y: hoverLift, transition: CARD_SPRING } : undefined}
      whileTap={hoverLift !== 0 ? { scale: 0.99 } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * GSAP ScrollTrigger + Hero entrance helper.
 * Attach data-gsap attributes inside the scoped container:
 * - data-gsap="hero-item"    -> immediate staggered entrance on mount
 * - data-gsap="hero-card"    -> delayed floating glass card entrance
 * - data-gsap="reveal"       -> scroll-triggered smooth fade+up
 * - data-gsap="stagger"      -> scroll-triggered stagger on direct children
 * - data-gsap="parallax"     -> subtle vertical scroll parallax
 * - data-gsap="count"        -> animated number count-up (uses data-count-to & optional data-count-suffix)
 */
export function useGsapAnimations(scopeRef: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Hero immediate entrance
      const heroItems = scope.querySelectorAll<HTMLElement>('[data-gsap="hero-item"]');
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }

      // 2. Hero floating glass card entrance
      const heroCards = scope.querySelectorAll<HTMLElement>('[data-gsap="hero-card"]');
      if (heroCards.length > 0) {
        gsap.fromTo(
          heroCards,
          { y: 28, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            delay: 0.32,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }

      // 3. Scroll-triggered section reveals
      const reveals = scope.querySelectorAll<HTMLElement>('[data-gsap="reveal"]');
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      // 4. Scroll-triggered staggered grids / timelines
      const staggerGroups = scope.querySelectorAll<HTMLElement>('[data-gsap="stagger"]');
      staggerGroups.forEach((group) => {
        const items = Array.from(group.children) as HTMLElement[];
        if (items.length === 0) return;
        gsap.fromTo(
          items,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // 5. Scroll-scrubbed subtle parallax (e.g. hero cabinet photo)
      const parallaxEls = scope.querySelectorAll<HTMLElement>('[data-gsap="parallax"]');
      parallaxEls.forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.08, yPercent: -3 },
          {
            scale: 1,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });

      // 6. Scroll-triggered count-up numbers
      const counters = scope.querySelectorAll<HTMLElement>('[data-gsap="count"]');
      counters.forEach((el) => {
        const target = Number(el.dataset.countTo ?? '0');
        const suffix = el.dataset.countSuffix ?? '';
        if (!Number.isFinite(target) || target <= 0) return;

        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.35,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val)}${suffix}`;
          },
        });
      });
    }, scope);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
