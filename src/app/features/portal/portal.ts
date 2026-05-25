import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule } from '@angular/router'; // <-- Adicionado RouterOutlet

@Component({
  selector: 'app-portal',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterModule], // <-- Incluído aqui
  templateUrl: './portal.html'
})
export class Portal {
  userName = 'Diretoria Operacional';
  userRole = 'Operacional';
}