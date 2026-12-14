export interface Vehiculo {
  id: number;
  dorsal: string;
  marca: string;
  modelo: string;
  anio: number;
  categoria: 'Gran Turismo' | 'Sport Clasico' | 'Rally Historico';
  potencia: string;
  motor: string;
  descripcion: string;
  historial: string;
  destacado: boolean;
  imagen: string;
}