import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Vinilos } from './component/vinilos/vinilos.component';
import { Videojuegos } from './component/videojuegos/videojuegos.component';

const routes: Routes = [
  { path: '', redirectTo: 'vinilos', pathMatch: 'full' },
  { path: 'vinilos', component: Vinilos },
  { path: 'videojuegos', component: Videojuegos },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
