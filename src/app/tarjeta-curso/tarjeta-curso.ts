import { Component, Input } from '@angular/core';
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

  // resta un cupo, pero solo si todavia quedan
  inscribirse() {
    if (this.curso.cupos > 0) {
      this.curso.cupos--;
    }
  }
}