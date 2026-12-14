export interface Vehiculo {
  id: number;
  dorsal: string;
  marca: string;
  modelo: string;
  anio: number;
  categoria: 'Gran Turismo' | 'Sport Clásico' | 'Rally Histórico';
  potencia: string;
  motor: string;
  descripcion: string;
  historial: string;
  destacado: boolean;
  imagen: string;
}