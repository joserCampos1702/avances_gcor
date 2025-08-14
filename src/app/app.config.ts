import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser'; // Importa BrowserModule si es necesario para funcionalidades como renderizado del DOM

import { routes } from './app.routes'; // Asumiendo que tienes un archivo de rutas, si no, puedes omitirlo
import { CommonModule } from '@angular/common'; // Si CommonModule es necesario para alguna otra funcionalidad no cubierta por @if/@for

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes), // Si usas enrutamiento
    importProvidersFrom(BrowserModule, CommonModule) // Importa módulos necesarios para toda la aplicación
  ]
};