import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Curso } from '../curso';

@Component({
  imports: [FormsModule], // para poder usar ngModel
  selector: 'app-formulario-curso',
  styleUrl: './formulario-curso.css',
  templateUrl: './formulario-curso.html',
})
export class FormularioCurso {
  // avisa al padre y le manda el curso nuevo
  @Output() agregado = new EventEmitter<Curso>();

  // lo que se escribe en el formulario
  nombre = '';
  docente = '';
  cupos: number | null = null;
  error = '';

  guardar() {
    // reviso que no falte nada
    if (this.nombre.trim() === '' || this.docente.trim() === '' || this.cupos === null) {
      this.error = 'Completa el nombre, el docente y los cupos';
      return;
    }

    if (this.cupos < 1 || !Number.isInteger(this.cupos)) {
      this.error = 'Los cupos deben ser un número entero desde 1';
      return;
    }

    // si todo esta bien mando el curso al padre
    this.agregado.emit({
      id: Date.now(), // la hora en numeros, asi no se repite
      nombre: this.nombre.trim(),
      docente: this.docente.trim(),
      cupos: this.cupos,
      icono: '📘',
    });

    // dejo el formulario vacio
    this.nombre = '';
    this.docente = '';
    this.cupos = null;
    this.error = '';
  }
}