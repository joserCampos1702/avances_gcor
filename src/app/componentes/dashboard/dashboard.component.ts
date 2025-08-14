// dashboard.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProgressChartComponent } from '../progress-chart/progress-chart.component'; // Assuming this component exists

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, ProgressChartComponent],
  templateUrl: './dashboard.component.html',
  
})
export class DashboardComponent {
  activeProject: 'gfip' | 'gcor' = 'gfip'; // Default active project

  /**
   * Sets the active project to display details for.
   * @param project The project identifier ('gfip' or 'gcor').
   */
  setActiveProject(project: 'gfip' | 'gcor'): void {
    this.activeProject = project;
  }
}
