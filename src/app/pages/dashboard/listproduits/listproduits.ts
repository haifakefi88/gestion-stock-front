import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StockService } from '../../../services/stock';
import { Produit } from '../../../models/produit';

@Component({
  selector: 'app-listproduits',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listproduits.html',
  styleUrl: './listproduits.css'
})
export class Listproduits implements OnInit {

  productlist = signal<Produit[]>([]);

  constructor(private stockservice: StockService) {}

  ngOnInit(): void {
    this.getAllProduits();
  }

  getAllProduits(): void {
    this.stockservice.getAllProduits().subscribe({
      next: (data: any) => this.productlist.set(data),
      error: (err) => console.error('Erreur de chargement des produits :', err)
    });
  }

  // Acheter : quantité + 1
 /* acheter(produit: Produit): void {
    this.changerQuantite(produit, (produit.quantite ?? 0) + 1);
  }

  // Vendre : quantité - 1 (jamais en dessous de 0)
  vendre(produit: Produit): void {
    const quantite = produit.quantite ?? 0;
    if (quantite <= 0) return;
    this.changerQuantite(produit, quantite - 1);
  }

  private changerQuantite(produit: Produit, quantite: number): void {
    const modifie: Produit = { ...produit, quantite };

    this.stockservice.updateProduit(modifie).subscribe({
      next: () => {
        this.productlist.update(list =>
          list.map(p => (p.id === produit.id ? modifie : p))
        );
      },
      error: (err) => console.error('Erreur de mise à jour :', err)
    });
  }
*/
  // Supprimer le produit
  supprimer(produit: Produit): void {
    if (!confirm(`Supprimer le produit « ${produit.titre} » ?`)) return;

    this.stockservice.deleteProduit(produit.id!).subscribe({
      next: () => {
        this.productlist.update(list => list.filter(p => p.id !== produit.id));
      },
      error: (err) => console.error('Erreur de suppression :', err)
    });
  }

  getStatusClass(status?: string | null): string {
    switch (status?.toLowerCase()) {
      case 'actif':
      case 'active':
        return 'badge-success';
      case 'en attente':
      case 'pending':
        return 'badge-warning';
      case 'inactif':
      case 'expiré':
        return 'badge-danger';
      default:
        return 'badge-default';
    }
  }
}
