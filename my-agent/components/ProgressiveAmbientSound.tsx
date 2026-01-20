'use client';

import { useEffect, useRef, useState } from 'react';
import { Howl } from 'howler';

interface ProgressiveAmbientSoundProps {
  enabled: boolean;
  volume?: number;
}

export default function ProgressiveAmbientSound({ enabled, volume = 0.3 }: ProgressiveAmbientSoundProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const hoverSoundRef = useRef<Howl | null>(null);
  const sectionSoundRef = useRef<Howl | null>(null);
  const gradientSoundRef = useRef<Howl | null>(null);

  useEffect(() => {
    if (!enabled) return;

    // Create hover tone sound (gentle bell-like tone)
    hoverSoundRef.current = new Howl({
