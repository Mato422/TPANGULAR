import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ObjectsService } from './objects.service';
import { ApiObject } from './api-object';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  title = 'TP ANGULAR DISENO WEB';
  objects: ApiObject[] = [];

  form: ApiObject = {
    name: '',
    data: {
      color: '',
      // @ts-ignore
      price: undefined
    }
  };

  editingId: string | null = null;
  loading = false;
  errorMessage = '';

  constructor(private objectsService: ObjectsService) {}

  ngOnInit(): void {
    this.loadObjects();
  }

  loadObjects(): void {
    this.loading = true;
    this.errorMessage = '';
    this.objectsService.getAll().subscribe({
      next: data => {
        this.objects = data;
        this.loading = false;
      },
      error: err => {
        console.error(err);
        this.errorMessage = 'Error al cargar la lista';
        this.loading = false;
      }
    });
  }

  submitForm(): void {
    if (!this.form.name) {
      this.errorMessage = 'El nombre es obligatorio';
      return;
    }

    this.errorMessage = '';

    if (this.editingId) {
  // UPDATE
  this.objectsService.update(this.editingId, this.form).subscribe({
    next: (updated) => {
      
      const index = this.objects.findIndex(o => o.id === updated.id);
      if (index !== -1) {
        this.objects[index] = updated;
      }
      this.resetForm();
    },
    error: (err) => {
      console.error(err);
      this.errorMessage = 'Error al actualizar';
    }
  });
}

    
    else {
  
  this.objectsService.create(this.form).subscribe({
    next: (created) => {
      
      this.objects.push(created);
      this.resetForm();
      
    },
    error: (err) => {
      console.error(err);
      this.errorMessage = 'Error al cargar el producto';
    }
  });
}

  }

  edit(obj: ApiObject): void {
    this.editingId = obj.id ?? null;
    this.form = {
      id: obj.id,
      name: obj.name,
      data: {
        color: obj.data?.color ?? '',
        price: obj.data?.price ?? undefined
      }
    };
  }

  delete(id?: string): void {
    if (!id) return;
    if (!confirm('Desea eliminar el producto?')) return;

   this.objectsService.delete(id).subscribe({
  next: () => {
    this.objects = this.objects.filter(o => o.id !== id);
  },
  error: (err) => {
    console.error(err);
    this.errorMessage = 'Error al eliminar producto';
  }
});

  }

  resetForm(): void {
    this.editingId = null;
    this.form = {
      name: '',
      data: {
        color: '',
        // @ts-ignore
        price: undefined
      }
    };
  }
}
