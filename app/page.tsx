import { El7araBrandExperience } from '@/components/El7araBrandExperience';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const apiKey =
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    '';

  return <El7araBrandExperience apiKey={apiKey} />;
}
