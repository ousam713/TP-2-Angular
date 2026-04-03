import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../app';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class.completed]="task.completed">
      <input type="checkbox" [checked]="task.completed" (change)="onToggle()" />
      <span>{{ task.priorite }}</span>
      <p [style.text-decoration]="task.completed ? 'line-through' : 'none'">
        {{ task.titre }}
      </p>
      <button (click)="onDelete()">Supprimer</button>
    </div>
  `
})
export class TaskItemComponent {

  @Input() task!: Task;

  @Output() toggleComplete = new EventEmitter<number>();
  @Output() deleteTask     = new EventEmitter<number>();

  onToggle(): void { this.toggleComplete.emit(this.task.id); }
  onDelete(): void { this.deleteTask.emit(this.task.id); }
}