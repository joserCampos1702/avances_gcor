// reportes-main.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportesGifpComponent } from '../reportes-gifp/reportes-gifp.component';
import { ReportesGcorComponent } from '../reportes-gcor/reportes-gcor.component';

@Component({
  selector: 'app-reportes-main',
  standalone: true,
  imports: [CommonModule, ReportesGifpComponent, ReportesGcorComponent],
  templateUrl: './reportes-main.component.html',
})
export class ReportesMainComponent {
  activeReportProject: 'gifp' | 'gcor' = 'gifp'; // Default active report project

  /**
   * Sets the active report project to display.
   * @param project The project identifier ('gifp' or 'gcor').
   */
  setActiveReportProject(project: 'gifp' | 'gcor'): void {
    this.activeReportProject = project;
  }
}