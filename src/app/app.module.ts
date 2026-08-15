import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { App } from './app.component';
import { VinilosComponent } from './component/vinilos/vinilos.component';
import { VideojuegosComponent } from './component/videojuegos/videojuegos.component';

@NgModule({
  declarations: [App, VinilosComponent, VideojuegosComponent],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
