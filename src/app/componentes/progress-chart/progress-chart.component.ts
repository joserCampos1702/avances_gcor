import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-progress-chart',
  templateUrl: './progress-chart.component.html',
  // Si usas componentes standalone, deberías añadir esto:
  // standalone: true,
})
export class ProgressChartComponent implements AfterViewInit, OnDestroy {
  @ViewChild('progressChart') private chartRef!: ElementRef;
  private chart!: Chart;

  ngAfterViewInit(): void {
    this.createChart();
  }

  ngOnDestroy(): void {
    // Destruir la instancia del gráfico para evitar fugas de memoria
    if (this.chart) {
      this.chart.destroy();
    }
  }

  createChart(): void {
    const ctx = this.chartRef.nativeElement.getContext('2d');
    this.chart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Conceptualización Completada', 'Fases Pendientes'],
        datasets: [{
          data: [33.3, 66.6],
          backgroundColor: ['#002D87', '#e5e7eb'],
          borderColor: ['#f8fafc', '#f8fafc'],
          borderWidth: 4,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '60%',
        plugins: {
          legend: { display: false },
          tooltip: {
            enabled: true,
            callbacks: {
              label: function(context) {
                let label = context.label || '';
                if (label) { label += ': '; }
                if (context.parsed !== null) { label += context.parsed + '%'; }
                return label;
              }
            }
          }
        }
      }
    });
  }
}