import { Component, signal } from '@angular/core';

interface EventoPrograma {
  hora: string;
  titulo: string;
  lugar: string;
  descripcion: string;
  tramo?: string;
}

@Component({
  selector: 'app-itinerario',
  templateUrl: './itinerario.html',
  styleUrl: './itinerario.scss'
})
export class Itinerario {
  programa = signal<EventoPrograma[]>([
    {
      hora: '08:30 h',
      titulo: 'Verificaciones técnicas y apertura del parque cerrado',
      lugar: 'Paseo de la Lonja, San Lorenzo de El Escorial',
      descripcion: 'Entrega de dorsales, revisión de seguridad, precintado de odómetros y briefing de seguridad.'
    },
    {
      hora: '10:00 h',
      titulo: 'Salida oficial — Etapa 1: Sierra y Regularidad',
      lugar: 'Salida desde Paseo de la Lonja',
      descripcion: 'Tramo de regularidad histórica a media impuesta con controles secretos en carretera de montaña.',
      tramo: 'Etapa 1 · 68 km · Media 46 km/h'
    },
    {
      hora: '12:00 h',
      titulo: 'Reagrupamiento y exhibición en plaza histórica',
      lugar: 'Plaza Mayor de Robledo de Chavela',
      descripcion: 'Estacionamiento en parque cerrado abierto al público y control de tiempos intermedio.',
      tramo: 'Etapa 2 · 44 km · Enlace y tramo controlado'
    },
    {
      hora: '14:15 h',
      titulo: 'Almuerzo de confraternidad y entrega de trofeos',
      lugar: 'Finca El Castañar',
      descripcion: 'Comida de participantes, lectura de clasificaciones provisionales y entrega de placas conmemorativas.'
    }
  ]);
}