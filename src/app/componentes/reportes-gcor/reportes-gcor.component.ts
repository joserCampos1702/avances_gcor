// reportes-gcor.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FaseReporteComponent, PhaseReportData } from '../fase-reporte/fase-reporte.component';

@Component({
  selector: 'app-reportes-gcor',
  standalone: true,
  imports: [CommonModule, FaseReporteComponent],
  templateUrl: './reportes-gcor.component.html'
})
export class ReportesGcorComponent implements OnInit {
  gcorPhases: (PhaseReportData & { shortTitle: string })[] = [
    {
      id: 'conceptualizacion',
      shortTitle: 'Conceptualización',
      title: 'Reporte: Fase de Conceptualización (Portal GCOR MAWARI)',
      description: 'Esta fase se enfocó en la definición del alcance, los objetivos y los requisitos funcionales y no funcionales para la modernización del Portal GCOR MAWARI. Se realizaron análisis de sistemas existentes y se identificaron las áreas de mejora para el diagnóstico de fallas y la gestión de información estratégica.',
      monthlyUpdates: [
        { date: 'Junio 2025', details: 'El levantamiento de información realizado para el proyecto de actualización y migración del sistema de gestión actual de la gerencia, desarrollado en WordPress. El objetivo es evolucionar hacia una arquitectura tecnológica moderna, robusta y escalable, utilizando Angular 19 para el frontend, Node.js para el backend y PostgreSQL como gestor de base de datos.' },
        
      ],
      evidence: [
        { type: 'pdf', url: 'https://publuu.com/flip-book/932915/2056999', description: 'Estudio de Viabilidad - Portal GCOR' },
      ]
    },
    {
      id: 'inicio-diseno',
      shortTitle: 'Diseño UI/UX',
      title: 'Reporte: Inicio de Fase de Diseño (Portal GCOR MAWARI)',
      description: 'En esta etapa se comenzó el diseño de la arquitectura del nuevo portal, incluyendo la definición de los microservicios, la estructura de la base de datos y la planificación de la interfaz de usuario. Se priorizó la modularidad y la escalabilidad del sistema.',
      monthlyUpdates: [
      ],
      evidence: [
      ]
    },
    {
      id: 'desarrollo-microservicios',
      shortTitle: 'Microservicios',
      title: 'Reporte: Fase de Desarrollo Microservicios (Portal GCOR MAWARI)',
      description: 'Esta fase se dedica a la implementación individual de cada microservicio que conformará el Portal GCOR MAWARI. Cada microservicio se desarrolla, prueba y documenta de forma independiente para asegurar su funcionalidad y rendimiento óptimo.',
      monthlyUpdates: [
      ],
      evidence: [
      ]
    },
    {
      id: 'desarrollo-repositorio',
      shortTitle: 'Desarrollo Repositorio',
      title: 'Reporte: Fase de Desarrollo Repositorio GCOR (Portal GCOR MAWARI)',
      description: 'Esta fase se enfoca en la construcción del repositorio centralizado de información estratégica de la gerencia GCOR. Se implementan mecanismos para la carga, almacenamiento, indexación y recuperación eficiente de documentos, reportes y datos históricos, asegurando la seguridad y accesibilidad.',
      monthlyUpdates: [
      ],
      evidence: [
      ]
    },
    {
      id: 'despliegue-servidor-cantv',
      shortTitle: 'Despliegue Servidor',
      title: 'Reporte: Despliegue a Servidor CANTV (Portal GCOR MAWARI)',
      description: 'En esta fase, el Portal GCOR MAWARI se despliega en los servidores de CANTV. Se configuran los entornos de producción, se realizan pruebas de integración de todos los microservicios y se verifica la conectividad con los sistemas existentes.',
      monthlyUpdates: [
      ],
      evidence: [
      ]
    },
    {
      id: 'web-landing-gcor',
      shortTitle: 'Web Landing',
      title: 'Reporte: Web Landing GCOR (Portal GCOR MAWARI)',
      description: 'Esta fase se dedica al diseño y desarrollo de la página de aterrizaje (landing page) del Portal GCOR MAWARI. El objetivo es crear una interfaz atractiva y informativa que sirva como punto de acceso principal para los usuarios, destacando las funcionalidades clave y beneficios del nuevo sistema.',
      monthlyUpdates: [
      ],
      evidence: [
      ]
    }
  ];

  activePhase: string = this.gcorPhases[0].id; // Default to the first phase
  activePhaseData: PhaseReportData | undefined;

  ngOnInit(): void {
    this.setActivePhase(this.activePhase); // Set initial data on component load
  }

  /**
   * Sets the active phase to display its report.
   * @param phaseId The ID of the phase to activate.
   */
  setActivePhase(phaseId: string): void {
    this.activePhase = phaseId;
    this.activePhaseData = this.gcorPhases.find(phase => phase.id === phaseId);
  }
}
