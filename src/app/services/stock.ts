import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produit } from '../models/produit';
import { MouvementStock } from '../models/MouvementStock';




@Injectable({
  providedIn: 'root',
})
export class StockService {
  private api = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  getAllProduits() {
  return this.http.get(
    'http://localhost:8080/produits/getallproduits'
  );
}

 updateProduit(produit: Produit): Observable<Produit> {
  return this.http.put<Produit>(`${this.apiUrl}/produits/${produit.id}`, produit);
}

deleteProduit(id: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/produits/${id}`);
}

}
