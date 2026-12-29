import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Curso } from '../curso';

@Component({
  imports: [],
  selector: 'app-tarjeta-curso',
  styleUrl: './tarjeta-curso.css',
  templateUrl: './tarjeta-curso.html',
})
export class TarjetaCurso {
  // aqui llega el curso que manda lista-cursos
  @Input() curso!: Curso;

  // avisa al padre que curso hay que quitar
  @Output() eliminado = new EventEmitter<number>();

  // resta un cupo, pero solo si todavia quedan
  inscribirse() {
    if (this.curso.cupos > 0) {
      this.curso.cupos--;
    }
  }

  // manda el id del curso al padre
  eliminar() {
    this.eliminado.emit(this.curso.id);
  }
}