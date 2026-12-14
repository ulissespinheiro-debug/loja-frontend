import { Routes } from '@angular/router';
import { ListaProdutos } from './lista-produtos/lista-produtos';
import { DetalheProduto } from './detalhe-produto/detalhe-produto';

// Cada rota diz qual componente aparece no <router-outlet> do app.html
export const routes: Routes = [
  { path: '', redirectTo: 'produtos', pathMatch: 'full' },
  { path: 'produtos', component: ListaProdutos },
  { path: 'produtos/:id', component: DetalheProduto },
  { path: '**', redirectTo: 'produtos' },
];
