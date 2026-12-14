import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { routes } from './app.routes';

// Para mostrar o preço no formato brasileiro (R$ 1.999,90)
registerLocaleData(localePt);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),    // liga as rotas (app.routes.ts)
    provideHttpClient(),      // libera o HttpClient usado no ProdutoService
    { provide: LOCALE_ID, useValue: 'pt-BR' },
  ],
};
