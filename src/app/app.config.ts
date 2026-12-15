import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
// import { CarouselModule } from 'ngx-owl-carousel-o';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter} from '@angular/router';
import { routes } from './app.routes';
import { tokenHttpInterceptor } from './core/token-http-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([tokenHttpInterceptor])),
   
  ],
};
