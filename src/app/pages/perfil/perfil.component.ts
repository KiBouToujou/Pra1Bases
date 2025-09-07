import { Component } from '@angular/core';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.scss']
})
export class PerfilComponent {
  usuario = {
    nombre: "Morales Paz Antonio Everardo",
    email: "antonio.moralespa@alumno.buap.mx",
    telefono: "244-128-5708",
    direccion: "Guerrero 54",
    fechaN: "10-05-2004"
  }
}
