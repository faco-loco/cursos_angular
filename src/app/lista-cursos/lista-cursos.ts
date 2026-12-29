import { Component } from '@angular/core';
import { Curso } from '../curso';
import { FormularioCurso } from '../formulario-curso/formulario-curso';
import { TarjetaCurso } from '../tarjeta-curso/tarjeta-curso';

@Component({
  imports: [TarjetaCurso, FormularioCurso],
  selector: 'app-lista-cursos',
  styleUrl: './lista-cursos.css',
  templateUrl: './lista-cursos.html',
})
export class ListaCursos {
  // mis 6 cursos, uno ya empieza sin cupos para probar
  cursos: Curso[] = [
    { id: 1, nombre: 'Programación en Python', docente: 'Ing. Andrea Morales', cupos: 12, icono: '🐍' },
    { id: 2, nombre: 'Desarrollo Web con Angular', docente: 'Ing. Carlos Vega', cupos: 8, icono: '🌐' },
    { id: 3, nombre: 'Bases de Datos', docente: 'Ing. Lucía Paredes', cupos: 2, icono: '🗄️' },
    { id: 4, nombre: 'Inteligencia Artificial', docente: 'Dr. Mateo Salazar', cupos: 5, icono: '🤖' },
    { id: 5, nombre: 'Estadística Aplicada', docente: 'Msc. Diana Rivas', cupos: 0, icono: '📊' },
    { id: 6, nombre: 'Ciberseguridad', docente: 'Ing. Pablo Andrade', cupos: 10, icono: '🔐' },
  ];

  // los colores de las tarjetas
  colores = ['#22404f', '#1f6f54', '#b3382c', '#2b4c9b', '#6b3a8c', '#9a5a00'];

  // recibe el curso que manda el formulario y lo pone en la lista
  agregarCurso(curso: Curso) {
    this.cursos.push(curso);
  }

  // recibe el id que manda la tarjeta y quita ese curso
  eliminarCurso(id: number) {
    this.cursos = this.cursos.filter((c) => c.id !== id);
  }
}