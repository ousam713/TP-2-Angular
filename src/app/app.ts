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

    <p>Total des tâches : {{ tasks.length }}</p>

    <input
      type="text"
      [(ngModel)]="newTitle"
      placeholder="Nouvelle tâche..."
    />
      <input
      type="radio"
      name="difficulty"
      value="low"
      [(ngModel)]="difficulty"
    /> Low
    <input
      type="radio"
      name="difficulty"
      value="medium"
      [(ngModel)]="difficulty"
    /> Medium
    <input
      type="radio"
      name="difficulty"
      value="high"
      [(ngModel)]="difficulty"
    /> High

    <button
      [disabled]="newTitle.trim() === ''"
      (click)="addTask()">
      Ajouter
    </button>

    <input
      type="text"
      [(ngModel)]="filterText"
      placeholder="Filtrer par titre..."
    />

    <app-task-stats [tasks]="tasks" [title]="'Mes tâches'"></app-task-stats>

    <!-- Affichage de la liste filtrée -->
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
    { id: 1, titre: 'Fair TP spring',  completed: true,  priorite: 'high'   },
    { id: 2, titre: 'Implémenter les interfaces', completed: false, priorite: 'medium' },
    { id: 3, titre: 'push en github', completed: false, priorite: 'low'    },
  ];
  newTitle: string = '';
  difficulty: 'low' | 'medium' | 'high' = 'medium';
  filterText: string = '';

  private nextId = 4;

  addTask(): void {
    if (this.newTitle.trim() === '') return;

    this.tasks = [
      ...this.tasks,
      {
        id: this.nextId++,
        titre: this.newTitle.trim(),
        completed: false,
        priorite: this.difficulty || 'medium'
      }
    ];

    this.newTitle = '';
    this.difficulty = 'medium';
  }

  filteredTasks(): Task[] {
    if (!this.filterText.trim()) return this.tasks;
    return this.tasks.filter(t =>
      t.titre.toLowerCase().includes(this.filterText.toLowerCase())
    );
  }
  onToggle(id: number): void {
    this.tasks = this.tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
  }

  onDelete(id: number): void {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }
}