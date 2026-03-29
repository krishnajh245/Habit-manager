'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';

const FRAME_COUNT = 27;

export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      // Important: the files are named "frame (1).jpg", "frame (2).jpg", etc.
      img.src = `/frames/frame (${i}).jpg`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setImagesLoaded(true);
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Smooth out the scroll progress using spring physics for that fluid cinematic feel
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const frameIndex = useTransform(smoothProgress, [0, 1], [0, FRAME_COUNT - 1]);

  // Handle Canvas Drawing
  const drawImage = (index: number) => {
    if (!canvasRef.current || images.length === 0 || !imagesLoaded) return;
    const canvas = setupCanvas(canvasRef.current);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = images[index];
    if (!img) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Calculate aspect ratio to cover full canvas gracefully
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;

    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = canvas.width / imgRatio;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      drawWidth = canvas.height * imgRatio;
      offsetX = (canvas.width - drawWidth) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Helper to ensure canvas is sized properly to window and handles high DPI
  const setupCanvas = (canvas: HTMLCanvasElement) => {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    // Only resize if actually changed
    if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.scale(dpr, dpr);
    }
    return canvas;
  };

  useMotionValueEvent(frameIndex, "change", (latest) => {
    // Math.round handles the floating point values ensuring we grab a valid array index
    drawImage(Math.round(latest));
  });

  // Handle Resize Events so canvas remains proportional
  useEffect(() => {
    const handleResize = () => {
      drawImage(Math.round(frameIndex.get()));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [imagesLoaded, images]);

  // Initial draw and Auto-Scroll
  useEffect(() => {
    if (!imagesLoaded) return;

    // Draw initial frame
    drawImage(Math.round(frameIndex.get()));

    // Auto-scroll logic to play the sequence slowly
    let animationFrameId: number;
    // Target is the bottom of the hero section
    const targetScroll = containerRef.current ? containerRef.current.offsetHeight - window.innerHeight : window.innerHeight * 2;
    // Adjust this value to make the scroll slower or faster (pixels per frame)
    const scrollSpeed = 0;

    const autoScroll = () => {
      const currentScroll = window.scrollY;
      if (currentScroll < targetScroll) {
        window.scrollBy(0, scrollSpeed);
        animationFrameId = requestAnimationFrame(autoScroll);
      }
    };

    // Wait 1 second after loading before driving the scroll
    const timeoutId = setTimeout(() => {
      animationFrameId = requestAnimationFrame(autoScroll);
    }, 1000);

    // Stop auto-scroll gracefully if the user attempts to interact
    const stopScroll = () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(timeoutId);
    };

    window.addEventListener('wheel', stopScroll, { passive: true });
    window.addEventListener('touchstart', stopScroll, { passive: true });
    window.addEventListener('mousedown', stopScroll, { passive: true });

    return () => {
      stopScroll();
      window.removeEventListener('wheel', stopScroll);
      window.removeEventListener('touchstart', stopScroll);
      window.removeEventListener('mousedown', stopScroll);
    };
  }, [imagesLoaded]);

  // Text overlay opacities
  const startOpacity = useTransform(smoothProgress, [0, 0.15, 0.25], [1, 1, 0]);
  const midOpacity = useTransform(smoothProgress, [0.35, 0.5, 0.65], [0, 1, 0]);
  const endOpacity = useTransform(smoothProgress, [0.75, 0.9, 1], [0, 1, 1]);

  return (
    <section ref={containerRef} className="relative h-[200vh] bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* The 3D Render Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-60"
        />

        {/* Loading Overlay */}
        {!imagesLoaded && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
            <div className="w-10 h-10 border-4 border-neon-green border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-sm tracking-widest text-neon-green font-medium animate-pulse">LOADING SEQUENCE</p>
          </div>
        )}

        {/* Overlay Text Content */}
        <div className="relative z-10 flex flex-col items-center justify-center pointer-events-none">
          <motion.h1
            style={{ opacity: startOpacity }}
            className="absolute text-5xl md:text-7xl font-bold tracking-tight text-white drop-shadow-2xl"
          >
            Start <span className="text-neon-green">Small</span>
          </motion.h1>

          <motion.h1
            style={{ opacity: midOpacity }}
            className="absolute text-5xl md:text-7xl font-bold tracking-tight text-white drop-shadow-2xl"
          >
            Stay <span className="text-neon-blue">Consistent</span>
          </motion.h1>

          <motion.h1
            style={{ opacity: endOpacity }}
            className="absolute text-5xl md:text-7xl font-bold tracking-tight text-white drop-shadow-2xl"
          >
            Build <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-green to-neon-blue">Momentum</span>
          </motion.h1>
        </div>

        {/* Soft bottom gradient to blend into next section */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-10" />
      </div>
    </section>
  );
}
