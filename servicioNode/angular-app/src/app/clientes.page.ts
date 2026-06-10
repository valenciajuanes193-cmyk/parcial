import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { lastValueFrom } from 'rxjs';
import { ClientesService, Estudiante } from './clientes.service';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clientes.page.html',
  styleUrls: ['./clientes.page.scss'],
})
export class ClientesPage { 
  protected estudiantes = signal<Estudiante[]>([]);
  protected loading = signal(false);
  protected error = signal('');
  protected editId = signal<number | null>(null);
  
  nombre = '';
  edad: number | null = null;
  matricula = '';
  prioridad = '';

  private readonly service = inject(ClientesService);

  constructor() {
    this.load();
  }

  protected async load() {
    this.loading.set(true);
    this.error.set('');

    try {
      const response = await lastValueFrom(this.service.list());
      this.estudiantes.set(response);
    } catch (error) {
      this.error.set('Error cargando estudiantes.');
    } finally {
      this.loading.set(false);
    }
  }

  resetForm() {
    this.editId.set(null);
    this.nombre = '';
    this.edad = null;
    this.matricula = '';
    this.prioridad = '';
  }

  edit(estudiante: Estudiante) {
    this.editId.set(estudiante.id);
    this.nombre = estudiante.nombre ?? '';
    this.edad = estudiante.edad ?? null;
    this.matricula = estudiante.matricula ?? '';
    this.prioridad = estudiante.prioridad ?? '';
  }

  async save() {
    if (!this.nombre) {
      this.error.set('El nombre es requerido.');
      return;
    }
    if (!this.prioridad || this.prioridad.length < 5) {
    this.error.set('Error: La prioridad debe tener al menos 5 caracteres.');
    return;
  }

    this.loading.set(true);
    this.error.set('');

    try {
      const payload = {
        nombre: this.nombre,
        edad: Number(this.edad),
        matricula: this.matricula,
        prioridad: this.prioridad,
      };

      if (this.editId() !== null) {
        await lastValueFrom(this.service.update(this.editId()!, payload));
      } else {
        await lastValueFrom(this.service.create(payload));
      }

      this.resetForm();
      await this.load();
    } catch (error) {
      this.error.set('Error guardando estudiante.');
    } finally {
      this.loading.set(false);
    }
  }

  async remove(id: number) {
    if (!confirm('¿Eliminar este estudiante?')) {
      return;
    }

    this.loading.set(true);
    this.error.set('');

    try {
      await lastValueFrom(this.service.delete(id));
      await this.load();
    } catch (error) {
      this.error.set('Error eliminando estudiante.');
    } finally {
      this.loading.set(false);
    }
  }
}