import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehiculosService } from '../../services/vehiculos'; // Si tu archivo es vehiculos.service.ts, añade .service aquí
import { Vehiculo } from '../../models/vehiculo.model';
import { VehicleCard } from '../../components/vehicle-card/vehicle-card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, VehicleCard],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit {
  private vehiculosService = inject(VehiculosService);

  vehiculos = signal<Vehiculo[]>([]);

  // Signal computada que filtra automáticamente los destacados
  destacados = computed(() => this.vehiculos().filter(v => v.destacado));

  ngOnInit(): void {
    this.vehiculosService.getVehiculos().subscribe(data => {
      this.vehiculos.set(data);
    });
  }
}