// reportes-gifp.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FaseReporteComponent } from '../fase-reporte/fase-reporte.component';
import {PhaseReportData} from '../fase-reporte/fase-reporte.component'



@Component({
  selector: 'app-reportes-gifp',
  standalone: true,
  imports: [CommonModule, FaseReporteComponent],
  templateUrl: './reportes-gifp.component.html',
})
export class ReportesGifpComponent implements OnInit {
  gifpPhases: (PhaseReportData & { shortTitle: string })[] = [
    {
      id: 'conceptualizacion',
      shortTitle: 'Conceptualización',
      title: 'Reporte: Fase de Conceptualización (Proyecto GIFP)',
      description: 'En esta fase inicial, se definieron los objetivos, el alcance y los requisitos generales del proyecto GIFP. Se realizaron reuniones con stakeholders clave para comprender las necesidades y expectativas, estableciendo las bases para el desarrollo futuro.',
      monthlyUpdates: [
        { date: 'Junio 2025', details: 'Se definieron los requisitos del proyecto mediante reuniones con áreas involucradas, análisis de datos clave y diseño de una arquitectura escalable, resultando en un esquema preliminar de base de datos.' },
       
      ],
      evidence: [
        { type: 'pdf', url: 'https://drive.google.com/file/d/1VfmZrWsMiTLGJd5yqynZbmekw35jjO2t/view?usp=sharing', description: 'Informe Técnico - Fase de conceptualización' },
      ]
    },
    {
      id: 'diseno-ui-ux',
      shortTitle: 'Diseño UI/UX',
      title: 'Reporte: Fase de Diseño UI/UX (Proyecto GIFP)',
      description: 'Durante esta fase, se crearon los diseños de interfaz de usuario (UI) y la experiencia de usuario (UX) para el sistema GIFP. Se desarrollaron wireframes, prototipos interactivos y maquetas visuales, buscando una interfaz intuitiva y eficiente para el personal de CANTV.',
      monthlyUpdates: [
        { date: 'Julio 2025', details: 'El proyecto presenta un 36% de avance global, con actividades completadas al 100% (diseño de botones, definición de fuentes, entornos dark/light mode, tablas, página de administración y recopilación de branding). Otras tareas avanzan parcialmente: diseño UI/UX (34%), componentes Front End (57%) y diseño de páginas (14%). Sin embargo, 12 actividades críticas no han iniciado (0%), incluyendo evaluación de hardware, propuestas de navbar/sidebar/widget, páginas principales (login, usuario), diseño de rutas y validación con el Front End Developer. Falta aprobación formal y ajustes de UX/UI para continuar con el desarrollo' },
        { date: 'Agosto 2025', details: 'El proyecto ha sido completado en su totalidad (100%), incluyendo todas las actividades previamente pendientes. Se finalizó el diseño UI/UX, los componentes Front End, las páginas (principal, login, usuario), así como las propuestas de navbar, sidebar y widgets. Además, se diseñaron todas las rutas (principal, administración y usuario), se evaluaron las tecnologías de hardware requeridas y se concluyó la discusión y aprobación del diseño con el Front End Developer, incorporando los ajustes finales de UX/UI.' },
        { date: 'Finalización', details: 'Todas las tareas inicialmente en 0% o avance parcial fueron culminadas, garantizando un producto integral y alineado con los estándares de la empresa. El entregable cumple con los plazos establecidos y los requerimientos técnicos y visuales definidos desde el inicio.' },
      ],
      evidence: [
        { type: 'pdf', url:'https://drive.google.com/file/d/1pFGzySXA2OKiRsxIPBMVWMwRZoM9wcOo/view?usp=sharing', description: 'Evidencias fotograficas diseños UA / UX' },
        { type: 'pdf', url: 'https://drive.google.com/file/d/1btGZc_MBc6FY-rFacw4bo0IM0QNDmq5K/view?usp=drive_link', description: 'Informe técnico fase de diseño' },
        { type: 'pdf', url: 'https://drive.google.com/file/d/15Vm5KRCrVezRhrgPpKD_ESPEatiMSRGQ/view?usp=drive_link', description: 'Guía del branding empresarial utilizado' }

      ]
    },
    {
      id: 'desarrollo',
      shortTitle: 'Desarrollo',
      title: 'Reporte: Fase de Desarrollo (Proyecto GIFP)',
      description: 'Esta es la fase central donde se construye el software. Se implementa la lógica de negocio, la interfaz de usuario y se integra con las bases de datos. El equipo de desarrollo trabaja en módulos específicos, realizando pruebas unitarias y de integración continuamente.',
      monthlyUpdates: [
      ],
      evidence: [
                { type: 'pdf', url: 'https://drive.google.com/file/d/19VJUZ2CTqpTTiV3l4W1vvQnECITJzYdm/view?usp=sharing', description: 'Informe técnico fase de desarrollo Julio' },

      ]
    },
    {
      id: 'estructura-bd',
      shortTitle: 'Estructura BD',
      title: 'Reporte: Estructura de Base de Datos (Proyecto GIFP)',
      description: 'En esta fase se diseñó y se implementó la base de datos que soportará el sistema GIFP. Se crearon esquemas, tablas, relaciones e índices para asegurar la integridad, eficiencia y escalabilidad de la información personal, administrativa, educativa y de rendimiento del personal de CANTV.',
      monthlyUpdates: [
      ],
      evidence: [
      ]
    },
    {
      id: 'desarrollo-apis',
      shortTitle: 'Desarrollo APIs',
      title: 'Reporte: Desarrollo de APIs y End-points (Proyecto GIFP)',
      description: 'Esta fase se centró en la creación y documentación de las APIs (Interfaces de Programación de Aplicaciones) y los end-points necesarios para que el frontend del sistema GIFP interactúe con la base de datos y la lógica de negocio. Se aseguró la seguridad, eficiencia y robustez de las comunicaciones.',
      monthlyUpdates: [
      ],
      evidence: [
      ]
    },
    {
      id: 'despliegue-servidor',
      shortTitle: 'Despliegue',
      title: 'Reporte: Despliegue a Servidor CANTV (Proyecto GIFP)',
      description: 'En esta fase final, el sistema GIFP se prepara para su puesta en producción. Se realiza el despliegue de la aplicación y la base de datos en los servidores de CANTV, configurando el entorno, realizando pruebas de rendimiento y asegurando la operatividad del sistema.',
      monthlyUpdates: [
      ],
      evidence: [
      ]
    }
  ];

  activePhase: string = this.gifpPhases[0].id; // Default to the first phase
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
    this.activePhaseData = this.gifpPhases.find(phase => phase.id === phaseId);
  }
}