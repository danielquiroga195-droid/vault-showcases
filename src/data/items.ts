export interface VaultItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  image: string;
  summary: string;
  extraInfo: string;
  specs: string[];
}

export const vaultItems: VaultItem[] = [
  {
    id: 'saturno-rauw',
    title: 'Saturno — Rauw Alejandro',
    subtitle: 'Tercer álbum de estudio',
    category: 'Música',
    year: '2022',
    image: '/img/saturno-rauw.jpg',
    summary:
      'Proyecto conceptual con estética sci-fi, synth-pop y reggaetón atmosférico que marcó una etapa muy distinta dentro de la música urbana.',
    extraInfo:
      'Destaca por su narrativa espacial, la transición entre temas y colaboraciones memorables. Ideal para escuchar completo con buenos audífonos o en el carro de noche.',
    specs: ['Formato: Álbum / Vinilo', 'Género: Synth-Reggaetón / Pop', 'Vibe: Sci-Fi Nocturno'],
  },
  {
    id: 'cod-black-ops-3',
    title: 'Call of Duty: Black Ops III',
    subtitle: 'Campaña, multijugador y Zombies',
    category: 'Gaming',
    year: '2015',
    image: '/img/bo3.jpg',
    summary:
      'Uno de los títulos más recordados de Treyarch por su ritmo frenético, sistema de especialistas y un modo Zombies con mapas icónicos.',
    extraInfo:
      'Entre rondas altas, easter eggs y partidas intensas con amigos, sigue siendo un referente para muchos jugadores que aman el arcade shooter.',
    specs: ['Estudio: Treyarch', 'Modo clave: Zombies & MP', 'Estado: Clásico de la saga'],
  },
  {
    id: 'boxeo',
    title: 'Boxeo',
    subtitle: 'Disciplina, ritmo y pegada',
    category: 'Deporte',
    year: 'Siempre',
    image: '/img/boxeo.jpg',
    summary:
      'Trabajo de pies, guardia, resistencia cardiovascular y cabeza fría bajo presión. Un deporte donde cada round exige enfoque total.',
    extraInfo:
      'Desde el trabajo de sombra y el golpeo al saco hasta el sparring, el boxeo enseña constancia, respiración y respeto dentro y fuera del ring.',
    specs: ['Enfoque: Técnica & Cardio', 'Base: Juego de pies y guardia', 'Mentalidad: Disciplina'],
  },
  {
    id: 'aston-martin-amb-001',
    title: 'Aston Martin AMB 001',
    subtitle: 'Supermoto de edición limitada',
    category: 'Máquinas',
    year: '2019',
    image: '/img/aston-martin-amb-001.png',
    summary:
      'Máquina nacida de la colaboración entre Aston Martin y Brough Superior, combinando fibra de carbono, aluminio mecanizado y motor V-twin turbo.',
    extraInfo:
      'Es una pieza de ingeniería extrema pensada para circuito: ligereza, líneas afiladas y una presencia que parece salida de un prototipo futurista.',
    specs: ['Colaboración: Aston Martin x Brough Superior', 'Chasis: Fibra de carbono', 'Producción: Edición limitada'],
  },
];
export function slugifyCategory(category: string): string {
  return category
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function getCategories() {
  const map = new Map<string, { name: string; slug: string; count: number }>();
  for (const item of vaultItems) {
    const slug = slugifyCategory(item.category);
    const current = map.get(slug);
    if (current) {
      current.count += 1;
    } else {
      map.set(slug, { name: item.category, slug, count: 1 });
    }
  }
  return Array.from(map.values());
}