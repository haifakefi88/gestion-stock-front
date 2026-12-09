import { Routes } from '@angular/router';
import { Listproduits } from './pages/dashboard/listproduits/listproduits';
import { Dashboard } from './pages/dashboard/dashboard';
import { Mouvements } from './pages/mouvements/mouvements';

const routes: Routes = [
    {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
 
   {
    path: 'dashboard',
    component: Dashboard,
    children: [
      {
        path: 'produits',
        component: Listproduits
      },

      { path: 'mouvements', component: Mouvements }

    ]
  }
];
export default routes;
