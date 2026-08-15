import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { App } from './app.component';
import { Vinilos } from './component/vinilos/vinilos.component';
import { Videojuegos } from './component/videojuegos/videojuegos.component';

@NgModule({
  declarations: [App, Vinilos, Videojuegos],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
