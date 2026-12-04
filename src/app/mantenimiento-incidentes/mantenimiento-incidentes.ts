import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Vehiculo {
  id: number;
  marca: string;
  modelo: string;
  placas: string;
  numero: string;
}

interface Registro {
  id: number;
  vehiculoId: number;
  numero: string;
  vehiculo: string;
  placas: string;
  tipo: string;
  detalle: string;
  fecha: string;
  costo: number;
  prioridad: string;
  estado: string;
}

@Component({
  imports: [FormsModule],
  selector: 'app-mantenimiento-incidentes',
  styleUrl: './mantenimiento-incidentes.css',
  templateUrl: './mantenimiento-incidentes.html',
})
export class MantenimientoIncidentes implements OnInit {
  // Catalogo
  vehiculos: Vehiculo[] = [
    { id: 1, numero: 'MT-001', marca: 'Bajaj', modelo: 'RE', placas: 'DEMO-001' },
    { id: 2, numero: 'MT-002', marca: 'TVS', modelo: 'King Deluxe Plus', placas: 'DEMO-002' },
    { id: 3, numero: 'MT-003', marca: 'Bajaj', modelo: 'RE', placas: 'DEMO-003' },
    { id: 4, numero: 'MT-004', marca: 'TVS', modelo: 'King Deluxe Plus', placas: 'DEMO-004' },
    { id: 5, numero: 'MT-005', marca: 'Bajaj', modelo: 'RE', placas: 'DEMO-005' },
  ];

  // Variables del componente
  seccion = 'Mantenimiento';
  busqueda = '';
  busquedaHistorial = '';
  filtroEstado = 'Todos';
  mostrarCatalogo = false;

  vehiculoSeleccionado: Vehiculo | null = null;

  detalle = '';
  fecha = '';
  costo: number | null = 0;
  prioridad = 'Media';

  enviado = false;
  mensaje = '';

  // Arreglo de registros
  registros: Registro[] = [];

  // Recuperar los datos guardados
  ngOnInit() {
    if (typeof localStorage !== 'undefined') {
      const datos = localStorage.getItem('motogest-mototaxis-mi');

      if (datos) {
        try {
          const lista = JSON.parse(datos);
          if (Array.isArray(lista)) {
            this.registros = lista;
          }
        } catch {
          this.registros = [];
        }
      }
    }
  }

  // Cambiar de apartado
  cambiarSeccion(seccion: string) {
    this.seccion = seccion;
    this.busquedaHistorial = '';
    this.filtroEstado = 'Todos';
    this.busqueda = '';
    this.mostrarCatalogo = false;
    this.limpiar();
  }

  // Mostrar u ocultar la lista de vehiculos
  abrirCatalogo() {
    this.mostrarCatalogo = !this.mostrarCatalogo;
    this.busqueda = '';
    this.limpiar();
  }

  // Buscar vehiculos
  get vehiculosFiltrados() {
    const texto = this.busqueda.toLowerCase().trim();

    return this.vehiculos.filter(
      (v) =>
        (v.marca + ' ' + v.modelo).toLowerCase().includes(texto) ||
        v.placas.toLowerCase().includes(texto) ||
        v.numero.toLowerCase().includes(texto),
    );
  }

  // Seleccionar un vehiculo de la tabla
  seleccionarVehiculo(vehiculo: Vehiculo) {
    this.limpiar();
    this.vehiculoSeleccionado = vehiculo;
  }

  // Registrar mantenimiento o incidente
  registrar() {
    this.enviado = false;

    if (!this.vehiculoSeleccionado) {
      this.mensaje = 'Selecciona un vehiculo.';
      return;
    }

    if (!this.detalle.trim() || !this.fecha) {
      this.mensaje = 'Completa los campos solicitados.';
      return;
    }

    if (this.seccion === 'Mantenimiento') {
      if (this.costo === null || !Number.isFinite(this.costo) || this.costo < 0) {
        this.mensaje = 'Ingresa un costo válido.';
        return;
      }
    }

    this.registros.push({
      id: Date.now(),
      vehiculoId: this.vehiculoSeleccionado.id,
      numero: this.vehiculoSeleccionado.numero,

      vehiculo: this.vehiculoSeleccionado.marca + ' ' + this.vehiculoSeleccionado.modelo,

      placas: this.vehiculoSeleccionado.placas,
      tipo: this.seccion,
      detalle: this.detalle,
      fecha: this.fecha,

      costo: this.seccion === 'Mantenimiento' ? Number(this.costo) : 0,

      prioridad: this.prioridad,
      estado: 'Pendiente',
    });

    this.limpiar();
    this.mostrarCatalogo = false;
    this.busquedaHistorial = '';
    this.filtroEstado = 'Todos';

    if (this.guardarDatos()) {
      this.enviado = true;
      this.mensaje = 'Registro guardado correctamente.';
    }
  }

  // Mostrar los registros de cada apartado
  get registrosFiltrados() {
    const texto = this.busquedaHistorial.toLowerCase().trim();
    return this.registros.filter(
      (r) =>
        r.tipo === this.seccion &&
        (this.filtroEstado === 'Todos' || r.estado === this.filtroEstado) &&
        (r.vehiculo + ' ' + r.numero + ' ' + r.placas + ' ' + r.detalle)
          .toLowerCase()
          .includes(texto),
    );
  }

  // Contar los mantenimientos
  get totalMantenimientos() {
    return this.registros.filter((r) => r.tipo === 'Mantenimiento').length;
  }

  // Contar los incidentes
  get totalIncidentes() {
    return this.registros.filter((r) => r.tipo === 'Incidente').length;
  }

  // Registros que todavia requieren atencion
  get pendientes() {
    return this.registros.filter((r) => r.estado !== 'Completado').length;
  }

  // Actualizar el estado de un registro
  cambiarEstado(registro: Registro) {
    if (registro.estado === 'Pendiente') {
      registro.estado = 'En proceso';
    } else if (registro.estado === 'En proceso') {
      registro.estado = 'Completado';
    }

    this.enviado = false;

    if (this.guardarDatos()) {
      this.enviado = true;
      this.mensaje = 'Estado actualizado correctamente.';
    }
  }

  // Guardar los registros en el navegador
  guardarDatos() {
    try {
      localStorage.setItem('motogest-mototaxis-mi', JSON.stringify(this.registros));

      return true;
    } catch {
      this.mensaje = 'El registro está en pantalla, pero no se pudo guardar en el navegador.';
      return false;
    }
  }

  // Limpiar los campos
  limpiar() {
    this.vehiculoSeleccionado = null;
    this.detalle = '';
    this.fecha = '';
    this.costo = 0;
    this.prioridad = 'Media';
    this.enviado = false;
    this.mensaje = '';
  }
}