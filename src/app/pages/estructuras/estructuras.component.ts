import { Component } from '@angular/core';

@Component({
  selector: 'app-estructuras',
  templateUrl: './estructuras.component.html',
  styleUrls: ['./estructuras.component.scss']
})

export class EstructurasComponent {
  mostrarMensaje = true;
  frutas = ['Manzana', 'Banana', 'Naranja', 'Pera'];
  colorSeleccionado = 'rojo';
  frutamas = 1;
}
