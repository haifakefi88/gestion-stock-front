
export interface MouvementStock {
  id: number;
  produitId: number;
  type: 'ENTREE' | 'SORTIE';
  quantite: number;
  dateMouvement: string;
  commentaire: string;
}
