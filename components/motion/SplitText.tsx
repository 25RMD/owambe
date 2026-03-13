'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { splitText } from '@/utils/splitText';

interface SplitTextProps {
    text: string;
    type?: 'words' | 'chars';
    className?: string;
    delayOffset?: number;
    staggerScale?: number;
}

export function SplitText({ 
    text, 
    type = 'words', 
    className = '', 
    delayOffset = 0,
    staggerScale = 1 
}: SplitTextProps) {
    const prefersReducedMotion = usePrefersReducedMotion();
    const parts = useMemo(() => splitText(text, type), [text, type]);
    const viewport = useMemo(() => ({ once: false, amount: 0.2 }), []);

    const containerVariants = useMemo(() => ({
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                delayChildren: delayOffset,
                staggerChildren: 0.04 * staggerScale
            }
        }
    }), [delayOffset, staggerScale]);

    const childVariants = useMemo(() => ({
        hidden: { y: '100%', opacity: 0 },
        visible: { 
            y: '0%', 
            opacity: 1,
            transition: { 
                duration: 0.8, 
                ease: [0.25, 1, 0.5, 1] as const
            }
        }
    }), []);

    if (prefersReducedMotion) {
        return (
            <motion.span 
                className={className} 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={viewport}
                transition={{ duration: 0.6, ease: "easeOut", delay: delayOffset }}
            >
                {text}
            </motion.span>
        );
    }

    return (
        <motion.span 
            className={className} 
            aria-label={text} 
            style={{ display: 'inline-block' }}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
        >
            {parts.map((part, i) => (
                <span key={i} aria-hidden="true" style={{ 
                    display: 'inline-block', 
                    overflow: 'hidden',
                    whiteSpace: type === 'words' ? 'nowrap' : 'pre' 
                }}>
                    <motion.span 
                        variants={childVariants}
                        style={{ display: 'inline-block' }}
                    >
                        {part.text}
                    </motion.span>
                    {part.suffix}
                </span>
            ))}
        </motion.span>
    );
}
