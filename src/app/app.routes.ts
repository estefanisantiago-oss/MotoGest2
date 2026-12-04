import { Routes } from '@angular/router';
import { PanelPrincipal } from './panel-principal/panel-principal';
import { GestionConductores } from './gestion-conductores/gestion-conductores';
import { PanelVehiculos } from './panel-vehiculos/panel-vehiculos';
import { MantenimientoIncidentes } from './mantenimiento-incidentes/mantenimiento-incidentes';

export const routes: Routes = [
  { path: '', redirectTo: 'PanelPrincipal', pathMatch: 'full' },
  { path: 'PanelPrincipal', component: PanelPrincipal },
  { path: 'Vehiculos', component: PanelVehiculos },
  { path: 'gestion-conductores', component: GestionConductores },
  { path: 'mantenimiento', component: MantenimientoIncidentes },
];