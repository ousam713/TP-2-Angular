import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../app';

@Component({
  selector: 'app-task-stats',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <h2>{{ title }}</h2>
      <p>Total : {{ total }}</p>
      <p>Terminées : {{ completed }}</p>
      <p>En attente : {{ pending }}</p>
      <p>Priorité haute : {{ highPriority }}</p>
    </div>
  `
})
export class TaskStatsComponent implements OnChanges {

  @Input() tasks: Task[] = [];
  @Input() title: string = 'Statistiques';

  get total(): number      { return this.tasks.length; }
  get completed(): number  { return this.tasks.filter(t => t.completed).length; }
  get pending(): number    { return this.tasks.filter(t => !t.completed).length; }
  get highPriority(): number { return this.tasks.filter(t => t.priorite === 'high').length; }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['tasks']) {
      const prev: number = changes['tasks'].previousValue?.length ?? 0;
      const curr: number = changes['tasks'].currentValue?.length  ?? 0;
      console.log(`[TaskStats] tasks changé : ancienne longueur = ${prev}, nouvelle longueur = ${curr}`);
    }
  }
}