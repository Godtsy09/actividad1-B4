import { Component } from '@angular/core';
import { Vinilo } from '../../models/vinilo.model';

@Component({
  selector: 'app-vinilos',
  standalone: false,
  templateUrl: './vinilos.component.html',
  styleUrl: './vinilos.component.scss',
})
export class Vinilos {
  readonly vinilos: Vinilo[] = [
    { id: 1, nombre: 'Abbey Road', precio: 29.99, categoria: 'Rock', color: '#e5383b' },
    { id: 2, nombre: 'Thriller', precio: 24.99, categoria: 'Pop', color: '#c9184a' },
    { id: 3, nombre: 'Kind of Blue', precio: 26.5, categoria: 'Jazz', color: '#9d0208' },
    { id: 4, nombre: 'Nevermind', precio: 27.99, categoria: 'Rock', color: '#d00000' },
    { id: 5, nombre: 'Back to Black', precio: 22.99, categoria: 'Soul', color: '#7f1d1d' },
    { id: 6, nombre: 'The Dark Side of the Moon', precio: 31.99, categoria: 'Rock', color: '#dc2f02' },
    { id: 7, nombre: 'To Pimp a Butterfly', precio: 33.5, categoria: 'Hip-Hop', color: '#b21e2d' },
    { id: 8, nombre: 'Born This Way', precio: 25.99, categoria: 'Pop', color: '#a4133c' },
  ];
}
