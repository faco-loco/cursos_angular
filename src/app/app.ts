import { Component } from '@angular/core';
import { ListaCursos } from './lista-cursos/lista-cursos';

@Component({
  imports: [ListaCursos], // importo el componente para poder usarlo
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}