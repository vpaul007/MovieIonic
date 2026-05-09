import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { provideHttpClient } from '@angular/common/http'; //added
import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import {IonicStorageModule} from '@ionic/storage-angular' //added
import { importProvidersFrom } from '@angular/core';
import { addIcons } from 'ionicons';
import { heart } from 'ionicons/icons';
import { heartOutline, homeOutline } from 'ionicons/icons';

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    importProvidersFrom(IonicStorageModule.forRoot()),
    provideHttpClient()
  ],
});
addIcons({
  'heart-outline': heartOutline,
  'home-outline': homeOutline,
  'heart': heart
});