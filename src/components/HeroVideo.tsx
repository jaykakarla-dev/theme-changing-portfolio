export default function HeroVideo({ play }: { play: boolean }) {
  return <img src="/assets/jay-cutout-960.webp" alt="Jay Kakarla" fetchPriority="high"
    className="h-full w-full object-contain object-bottom" style={{ opacity: play ? 1 : 0.95 }} />;
}
