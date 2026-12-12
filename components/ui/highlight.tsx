
"use client";

import { useEffect, useRef } from "react";
import { annotate } from "rough-notation";

type HighlightProps = {
    children: React.ReactNode;
    color?: string;
    type?: "highlight" | "underline" | "circle" | "box" | "strike-through" | "crossed-off";
    strokeWidth?: number;
    animationDuration?: number;
};

export default function Highlight({
    children,
    color = "#A5D8FF",
    type = "highlight",
    strokeWidth = 3,
    animationDuration = 500,
}: HighlightProps) {
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        if (!ref.current) return;

        const annotation = annotate(ref.current, {
            type,
            color,
            strokeWidth,
            animationDuration,
            padding: 3,
            animate: true,
        });

        annotation.show();

        return () => annotation.remove();
    }, [color, type, strokeWidth, animationDuration]);

    return <span ref={ref}>{children}</span>;
}
