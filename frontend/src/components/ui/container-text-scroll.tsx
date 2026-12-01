"use client";
import React, { useRef } from "react";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";

/**
 * A card that tips up out of the page as you scroll and settles flat, with a title that
 * rises into place above it. The title sits above the card (not on top of it) so the
 * card's content stays clear.
 */
export const ContainerTextScroll = ({
  titleComponent,
  children,
}: {
  titleComponent?: string | React.ReactNode;
  children: React.ReactNode;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "center center"] });

  const [isMobile, setIsMobile] = React.useState(false);
  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const rotate = useTransform(scrollYProgress, [0, 1], [-20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], isMobile ? [0.9, 1] : [0.92, 1]);
  const translateY = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const titleY = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);

  return (
    <div ref={containerRef} className="relative flex flex-col items-center justify-center px-2 md:px-6 [perspective:1200px]">
      {titleComponent && (
        <motion.div style={{ translateY: titleY, opacity: titleOpacity }} className="mb-8 md:mb-12 w-full text-center">
          {titleComponent}
        </motion.div>
      )}
      <motion.div style={{ translateY }} className="relative w-full max-w-6xl">
        <Card rotate={rotate} scale={scale}>
          {children}
        </Card>
      </motion.div>
    </div>
  );
};

export const Card = ({
  rotate,
  scale,
  children,
}: {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  children: React.ReactNode;
}) => {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        boxShadow:
          "0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a, 0 233px 65px #00000003",
      }}
      className="relative w-full border border-white/15 bg-[#161616] rounded-[28px] overflow-hidden p-3 md:p-4"
    >
      {children}
    </motion.div>
  );
};
