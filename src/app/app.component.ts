import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TareasService } from './services/tareas.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  listaTareas: string[] = [];
  nuevaTarea: string = '';

  constructor(private tareasService: TareasService) {}

  ngOnInit(): void {
    this.listaTareas = this.tareasService.getTareas();
  }

  agregarTarea() {
    if (this.nuevaTarea.trim()) {
      this.tareasService.agregarTarea(this.nuevaTarea);
      this.listaTareas = this.tareasService.getTareas();
      this.nuevaTarea = '';
    }
  }

  eliminarTarea(index: number) {
    this.tareasService.eliminarTarea(index);
    this.listaTareas = this.tareasService.getTareas();
  }
}

