import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-panel-principal',
  styleUrl: './panel-principal.css',
  templateUrl: './panel-principal.html',
})
export class PanelPrincipal {
  TituloPrincipal = '¡Bienvenido a la gestión de vehículos!';
  parrafo1 = 'Administra y consulta los vehículos registrados en el sistema de manera rápida, sencilla y organizada. Mantén toda la información de tu flota bajo control.';
  eslogan = 'Tu flota, bajo control';
  parrafo2 = 'Organización, seguridad y eficiencia en un solo lugar.';


  categorias = [
    {id: 1, icono:'🛵', nombre: 'Vehiculos'},
    {id: 2, icono:'👨', nombre: 'Conductores'},
    {id: 3, icono:'👨‍🔧', nombre: 'Mantenimiento'},
    {id: 4, icono:'👨🛵', nombre: 'Asignación'},
  ]
}