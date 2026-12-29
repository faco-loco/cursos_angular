# Cursos disponibles

Actividades 1 y 2 de Angular: tarjeta de curso, formulario y lista comunicados.

Hecho por Francisco Pástor.

## Que hace

- Muestra los cursos, cada uno en su tarjeta
- El formulario agrega un curso nuevo y revisa que no falten datos
- El boton Inscribirse resta un cupo y se desactiva cuando ya no quedan
- El boton Eliminar quita el curso de la lista
- Muestra el total de cursos y un mensaje cuando no queda ninguno

## Componentes

- lista-cursos: es el padre y tiene el arreglo de cursos
- formulario-curso: hijo, manda el curso nuevo con @Output()
- tarjeta-curso: hijo, recibe el curso con @Input() y avisa con @Output() cual eliminar

## Como ejecutarlo

```
npm install
ng serve --open
```