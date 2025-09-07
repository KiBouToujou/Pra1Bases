import { Component, OnInit } from '@angular/core';
import { UsuarioService, Usuario } from 'src/app/core/services/usuarios.service';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.scss']
})
export class UsuariosComponent implements OnInit {
  usuarios: Usuario[] = [];
  cargando: boolean = true; // indicador de carga

  constructor(private usuarioService: UsuarioService) { }

  ngOnInit(): void {
    this.getUsuarios();
  }

  getUsuarios(): void {
    this.usuarioService.getUsuarios().subscribe({
      next: (data: Usuario[]) => {
        setTimeout(() => {
          this.usuarios = data;
          this.cargando = false;
          console.log('Usuarios cargados:', this.usuarios);
        }, 5000); // 2000 ms = 2 segundos
      },
      error: (error) => {
        console.error('Ocurrió un error al obtener los usuarios:', error);
        this.cargando = false;
      },
      complete: () => {
        console.log('La carga de usuarios ha finalizado.');
      }
    });
  }
}
