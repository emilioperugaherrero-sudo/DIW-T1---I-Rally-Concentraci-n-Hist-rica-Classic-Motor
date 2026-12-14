import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { VehiculosService } from '../../services/vehiculos'; // Ajusta a .service si tu archivo lo lleva
import { Vehiculo } from '../../models/vehiculo.model';
import { VehicleCard } from '../../components/vehicle-card/vehicle-card';

@Component({
  selector: 'app-catalogo',
  imports: [VehicleCard],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss'
})
export class Catalogo implements OnInit {
  private vehiculosService = inject(VehiculosService);

  // Signals reactivas de estado local
  vehiculos = signal<Vehiculo[]>([]);
  busqueda = signal<string>('');
  categoriaActiva = signal<string>('Todas');

  // Signal computada: extrae las categorías del JSON sin duplicados
  categorias = computed(() => {
    const lista = this.vehiculos().map(v => v.categoria);
    return ['Todas', ...new Set(lista)];
  });

  // Signal computada: filtra dinámicamente en tiempo real
  vehiculosFiltrados = computed(() => {
    const termino = this.busqueda().toLowerCase().trim();
    const categoria = this.categoriaActiva();

    return this.vehiculos().filter(v => {
      const coincideTexto =
        v.marca.toLowerCase().includes(termino) ||
        v.modelo.toLowerCase().includes(termino) ||
        v.anio.toString().includes(termino);
      const coincideCategoria = categoria === 'Todas' || v.categoria === categoria;

      return coincideTexto && coincideCategoria;
    });
  });

  ngOnInit(): void {
    this.vehiculosService.getVehiculos().subscribe(data => {
      this.vehiculos.set(data);
    });
  }

  actualizarBusqueda(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.busqueda.set(input.value);
  }

  seleccionarCategoria(cat: string): void {
    this.categoriaActiva.set(cat);
  }

  limpiarFiltros(): void {
    this.busqueda.set('');
    this.categoriaActiva.set('Todas');
  }
}