import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-inscripcion',
  imports: [ReactiveFormsModule],
  templateUrl: './inscripcion.html',
  styleUrl: './inscripcion.scss'
})
export class Inscripcion {
  private fb = inject(FormBuilder);

  enviado = signal<boolean>(false);

  formulario = this.fb.group({
    nombrePiloto: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', [Validators.required, Validators.pattern(/^[0-9+\s-]{9,15}$/)]],
    marca: ['', [Validators.required, Validators.minLength(2)]],
    modelo: ['', [Validators.required, Validators.minLength(2)]],
    anio: [1970, [Validators.required, Validators.min(1900), Validators.max(1996)]],
    matricula: ['', [Validators.required, Validators.minLength(4)]],
    categoria: ['Gran Turismo', [Validators.required]],
    aceptaReglamento: [false, [Validators.requiredTrue]]
  });

  campoInvalido(nombreCampo: string): boolean {
    const control = this.formulario.get(nombreCampo);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    this.enviado.set(true);
  }

  nuevaInscripcion(): void {
    this.formulario.reset({
      anio: 1970,
      categoria: 'Gran Turismo',
      aceptaReglamento: false
    });
    this.enviado.set(false);
  }
}