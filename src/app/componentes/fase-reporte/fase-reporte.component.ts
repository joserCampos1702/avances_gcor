// fase-reporte.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Pipe, PipeTransform } from '@angular/core';

// Interface for monthly updates
interface MonthlyUpdate {
  date: string;
  details: string;
}

// Interface for evidence items (PDFs, images)
interface EvidenceItem {
  type: 'pdf' | 'image';
  url: string;
  description: string;
}

// Interface for phase report data
export interface PhaseReportData {
  id: string;
  title: string;
  description: string;
  monthlyUpdates?: MonthlyUpdate[];
  evidence?: EvidenceItem[];
}

@Pipe({
  name: 'safeUrl',
  standalone: true
})
export class SafeUrlPipe implements PipeTransform {
  constructor(private sanitizer: DomSanitizer) {}
  transform(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}

@Component({
  selector: 'app-fase-reporte',
  standalone: true,
  imports: [CommonModule, SafeUrlPipe], // Import CommonModule and the new pipe
  templateUrl: './fase-reporte.component.html',
  
})
export class FaseReporteComponent {
  @Input() phaseData!: PhaseReportData; // Input property to receive phase data

  constructor() {} // DomSanitizer is used in the pipe, not directly here
}