import { Component } from '@angular/core';
import { HeaderComponent } from '../encabezado/encabezado';
import { FooterComponent } from '../footer/footer';
import { SeccionComponent } from '../collage/collage';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, SeccionComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class AppComponent {}

