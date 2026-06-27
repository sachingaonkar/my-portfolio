"use client";

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

interface AnimatedCounterProps {
  end: number;
  decimals?: number;
  suffix?: string;
}

export default function AnimatedCounter({
  end,
  decimals = 0,
  suffix = "",
}: AnimatedCounterProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });

  return (
    <div ref={ref}>
      {inView && (
        <CountUp
          end={end}
          duration={2}
          decimals={decimals}
          suffix={suffix}
        />
      )}
    </div>
  );
}