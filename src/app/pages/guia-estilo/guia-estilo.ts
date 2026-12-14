import { Component, signal } from '@angular/core';
import { VehicleCard } from '../../components/vehicle-card/vehicle-card';
import { Vehiculo } from '../../models/vehiculo.model';

interface TokenColor {
  nombre: string;
  variable: string;
  hex: string;
  uso: string;
}

@Component({
  selector: 'app-guia-estilo',
  imports: [VehicleCard],
  templateUrl: './guia-estilo.html',
  styleUrl: './guia-estilo.scss'
})
export class GuiaEstilo {
  colores = signal<TokenColor[]>([
    { nombre: 'British Racing Green', variable: '$color-primary-green', hex: '#004225', uso: 'Cabecera, botones principales y títulos' },
    { nombre: 'Burdeos Clasico', variable: '$color-secondary-burgundy', hex: '#6b1d2f', uso: 'Acentos deportivos, estados activos y alertas' },
    { nombre: 'Cuero Envejecido', variable: '$color-accent-leather', hex: '#8b5a2b', uso: 'Bordes técnicos, leyendas y detalles' },
    { nombre: 'Papel / Cuero Claro', variable: '$color-leather-light', hex: '#f4efe6', uso: 'Fondo general de la aplicación' },
    { nombre: 'Cromo Tecnico', variable: '$color-chrome', hex: '#d8dce0', uso: 'Divisores, marcos y bordes neutros' },
    { nombre: 'Asfalto / Carbon', variable: '$color-dark', hex: '#1c1e1f', uso: 'Texto principal y pie de página' }
  ]);

  vehiculoEjemplo = signal<Vehiculo>({
    id: 99,
    dorsal: '00',
    marca: 'Classic Motor',
    modelo: 'Berlinetta Prototipo',
    anio: 1965,
    categoria: 'Sport Clásico',
    potencia: '140 CV',
    motor: '2.0L 4 cilindros doble árbol',
    descripcion: 'Componente de demostración para validar el sistema de diseño y tipografía.',
    historial: 'Unidad de exhibición de la guía de estilo oficial del evento.',
    destacado: true,
    imagen: 'images/jaguar-etype.jpg',
  });
}