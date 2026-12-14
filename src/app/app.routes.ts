import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Catalogo } from './pages/catalogo/catalogo';
import { Itinerario } from './pages/itinerario/itinerario';
import { Inscripcion } from './pages/inscripcion/inscripcion';
import { GuiaEstilo } from './pages/guia-estilo/guia-estilo';

export const routes: Routes = [
  { path: '', component: Home, title: 'Inicio | Classic Motor Rally' },
  { path: 'catalogo', component: Catalogo, title: 'Catálogo | Classic Motor Rally' },
  { path: 'itinerario', component: Itinerario, title: 'Itinerario | Classic Motor Rally' },
  { path: 'inscripcion', component: Inscripcion, title: 'Inscripción | Classic Motor Rally' },
  { path: 'guia-estilo', component: GuiaEstilo, title: 'Guía de Estilo | Classic Motor Rally' },
  { path: '**', redirectTo: '' }
];