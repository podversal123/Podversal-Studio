"use client";

import TunnelGallery, { type TunnelItem } from "@/components/ui/tunnel-gallery";

// the gear in our Greater Noida West studio
const GEAR: TunnelItem[] = [
  { src: "/studio/s3.jpg", title: "Sennheiser Profile microphone" },
  { src: "/studio/s5.jpg", title: "Sony Alpha ZV-E10" },
  { src: "/studio/s6.jpg", title: "Digitek teleprompter" },
  { src: "/studio/s2.jpg", title: "Studio lighting rig" },
  { src: "/studio/s7.jpg", title: "Acoustic treatment" },
  { src: "/studio/s8.jpg", title: "Fluid-head tripod" },
  { src: "/studio/s1.jpg", title: "The podcast set" },
  { src: "/studio/s4.jpg", title: "Microphone detail", ratio: 1792 / 2400 },
  { src: "/studio/s9.jpg", title: "Boom arm" },
];

export default function StudioInventory() {
  return (
    <TunnelGallery
      items={GEAR}
      title="Our studio"
      caption="Cameras, microphones, teleprompters and lights in Greater Noida West"
      foreground="#f7f3ee"
      height="100svh"
    />
  );
}
