export type CatalogCategory = 'tutti' | 'toro' | 'giostre' | 'gonfiabili' | 'giochi' | 'food' | 'strutture'

export type CatalogItem = {
  id: string
  name: string
  category: CatalogCategory
  image: string
  featured?: boolean
  priceFrom?: string
}

export const catalogCategories: { id: CatalogCategory; label: string }[] = [
  { id: 'tutti', label: 'Tutti' },
  { id: 'toro', label: 'Toro Meccanico' },
  { id: 'giostre', label: 'Giostre' },
  { id: 'gonfiabili', label: 'Gonfiabili' },
  { id: 'giochi', label: 'Giochi' },
  { id: 'food', label: 'Food' },
  { id: 'strutture', label: 'Strutture' },
]

export const catalogItems: CatalogItem[] = [
  { id: 'toro-meccanico', name: 'Toro Meccanico', category: 'toro', image: '/catalog/toro-meccanico.png', featured: true, priceFrom: '€400' },
  { id: 'mini-toro', name: 'Mini Toro Meccanico', category: 'toro', image: '/catalog/mini-toro-meccanico.png', priceFrom: 'Su richiesta' },
  { id: 'carosello', name: 'Carosello', category: 'giostre', image: '/catalog/carosello.png' },
  { id: 'giostra-catene', name: 'Giostra a Catene', category: 'giostre', image: '/catalog/giostra-catene.png' },
  { id: 'albero-natale', name: 'Albero di Natale Gigante', category: 'giostre', image: '/catalog/albero-natale.png' },
  { id: 'autoscontro', name: 'Autoscontro', category: 'giostre', image: '/catalog/autoscontro.png' },
  { id: 'scivolo', name: 'Scivolo Gonfiabile', category: 'gonfiabili', image: '/catalog/scivolo-gonfiabile.png' },
  { id: 'wipeout', name: 'Wipeout', category: 'gonfiabili', image: '/catalog/wipeout.png' },
  { id: 'arena-calcio', name: 'Arena Calcio Saponato', category: 'gonfiabili', image: '/catalog/arena-calcio-saponato.png' },
  { id: 'jumping', name: 'Jumping', category: 'gonfiabili', image: '/catalog/jumping.png' },
  { id: 'surf-meccanico', name: 'Surf Meccanico', category: 'giochi', image: '/catalog/surf-meccanico.png' },
  { id: 'pungiball', name: 'Pungiball', category: 'giochi', image: '/catalog/pungiball.png' },
  { id: 'soccer-dart', name: 'Soccer Dart', category: 'giochi', image: '/catalog/soccer-dart.png' },
  { id: 'pesca-anatre', name: "Pesca d'Anatre", category: 'giochi', image: '/catalog/pesca-anatre.png' },
  { id: 'caretto', name: 'Il Caretto Dolcezza', category: 'food', image: '/catalog/caretto-dolcezza.png' },
  { id: 'gazebo', name: 'Gazebo 4×4', category: 'strutture', image: '/catalog/gazebo-4x4.png' },
]
