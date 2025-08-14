// app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { DashboardComponent } from './componentes/dashboard/dashboard.component';
import { ReportesMainComponent } from '../app/componentes/reportes-main/reportes-main.component'; // Import the new component

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, DashboardComponent, ReportesMainComponent], // Add ReportesMainComponent
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'project-dashboard';
  currentPage: 'dashboard' | 'reports' = 'dashboard'; // State to manage current view

  /**
   * Sets the current page to display.
   * @param page The page to display ('dashboard' or 'reports').
   */
  setCurrentPage(page: 'dashboard' | 'reports'): void {
    this.currentPage = page;
  }



   getImagePath(imageName: string): string {
  return `assets/images/${imageName}`;
}

}

