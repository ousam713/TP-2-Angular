import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskStatsComponent } from './task-stats/task-stats';
import { TaskItemComponent } from './task-item/task-item';

export interface Task {
  id: number;
  titre: string;
  completed: boolean;
  priorite: 'low' | 'medium' | 'high';
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskStatsComponent, TaskItemComponent],
  template: `
    <h1>Gestion des tâches</h1>

    <!-- Interpolation : total -->
    <p>Total des tâches : {{ tasks.length }}</p>

    <!-- Two-way binding : ajout -->
    <input type="text" [(ngModel)]="newTitle" placeholder="Nouvelle tâche..." />

    <!-- Property binding + Event binding -->
    <button [disabled]="newTitle.trim() === ''" (click)="addTask()">
      Ajouter
    </button>

    <!-- Two-way binding : filtre -->
    <input type="text" [(ngModel)]="filterText" placeholder="Filtrer par titre..." />

    <!-- Exercice 2 : composant statistiques -->
    <app-task-stats [tasks]="tasks" [title]="'Mes tâches'"></app-task-stats>

    <!-- Exercice 3 : liste avec *ngFor -->
    <div *ngFor="let task of filteredTasks()">
      <app-task-item
        [task]="task"
        (toggleComplete)="onToggle($event)"
        (deleteTask)="onDelete($event)">
      </app-task-item>
    </div>
  `
})
export class App {

  tasks: Task[] = [
    { id: 1, titre: 'Créer le projet Angular',  completed: true,  priorite: 'high'   },
    { id: 2, titre: 'Implémenter les bindings', completed: false, priorite: 'medium' },
    { id: 3, titre: 'Rédiger la documentation', completed: false, priorite: 'low'    },
  ];

  newTitle: string = '';
  filterText: string = '';
  private nextId = 4;

  addTask(): void {
    if (this.newTitle.trim() === '') return;
    this.tasks = [
      ...this.tasks,
      { id: this.nextId++, titre: this.newTitle.trim(), completed: false, priorite: 'medium' }
    ];
    this.newTitle = '';
  }

  filteredTasks(): Task[] {
    if (!this.filterText.trim()) return this.tasks;
    return this.tasks.filter(t =>
      t.titre.toLowerCase().includes(this.filterText.toLowerCase())
    );
  }

  // Exercice 3 : handlers des événements fils
  onToggle(id: number): void {
    this.tasks = this.tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
  }

  onDelete(id: number): void {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }
}