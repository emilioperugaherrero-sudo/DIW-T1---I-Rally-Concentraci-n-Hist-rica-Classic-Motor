import { Component, input, signal } from '@angular/core';
import { Vehiculo } from '../../models/vehiculo.model';

@Component({
  selector: 'app-vehicle-card',
  imports: [],
  templateUrl: './vehicle-card.html',
  styleUrl: './vehicle-card.scss'
})
export class VehicleCard {
  vehiculo = input.required<Vehiculo>();
  mostrarFicha = signal<boolean>(false);

  alternarFicha(): void {
    this.mostrarFicha.update(valor => !valor);
  }
}