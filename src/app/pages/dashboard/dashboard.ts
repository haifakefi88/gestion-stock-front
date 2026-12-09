import { Component, signal } from '@angular/core';
import { Mouvements } from '../mouvements/mouvements';
import { RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  imports: [RouterModule,CommonModule],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {

protected readonly title = signal('myapp');

  menuActif = 'dashboard';

  changerPage(page: string): void {
    this.menuActif = page;
  }
  
}
