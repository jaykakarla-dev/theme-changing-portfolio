import type { Project } from '../data/portfolio';
export default function ProjectVisual({ motif, cover = false }: { motif: Project['motif']; cover?: boolean }) {
  const catalogue = motif === 'scan';
  return <img className={cover ? 'w-full h-full object-cover' : 'w-full object-contain'} loading="lazy"
    src={catalogue ? '/assets/jubilant-international.webp' : '/assets/kineta.jpg'}
    alt={catalogue ? 'Furniture Hardware website' : 'KINETA storefront collection'} />;
}
