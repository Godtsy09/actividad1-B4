import { Component } from '@angular/core';
import { Videojuego } from '../../models/videojuego.model';

@Component({
  selector: 'app-videojuegos',
  standalone: false,
  templateUrl: './videojuegos.component.html',
  styleUrl: './videojuegos.component.scss',
})
export class Videojuegos {
  readonly videojuegos: Videojuego[] = [
    {
      id: 1,
      nombre: 'Super Mario Bros',
      precio: 19.99,
      genero: 'Plataformas',
      descripcion: 'El fontanero más famoso del mundo salva el Reino Champiñón.',
      color: '#e5383b',
    },
    {
      id: 2,
      nombre: 'The Legend of Zelda',
      precio: 29.99,
      genero: 'Aventura',
      descripcion: 'Link emprende una épica aventura para rescatar a la princesa Zelda.',
      color: '#9d0208',
    },
    {
      id: 3,
      nombre: 'Final Fantasy VII',
      precio: 24.5,
      genero: 'RPG',
      descripcion: 'Cloud y AVALANCHA luchan contra la corporación Shinra en Midgar.',
      color: '#b21e2d',
    },
    {
      id: 4,
      nombre: 'Street Fighter II',
      precio: 17.99,
      genero: 'Lucha',
      descripcion: 'El torneo de artes marciales más legendario de los salones arcade.',
      color: '#ff4d4d',
    },
    {
      id: 5,
      nombre: 'Sonic the Hedgehog',
      precio: 15.99,
      genero: 'Plataformas',
      descripcion: 'El erizo azul más veloz corre para derrotar al doctor Eggman.',
      color: '#c9184a',
    },
    {
      id: 6,
      nombre: 'FIFA 98',
      precio: 12.99,
      genero: 'Deportes',
      descripcion: 'El clásico del fútbol de los 90, con el modo Road to the World Cup.',
      color: '#dc2f02',
    },
    {
      id: 7,
      nombre: 'Halo: Combat Evolved',
      precio: 21.99,
      genero: 'Shooter',
      descripcion: 'El Jefe Maestro enfrenta al Covenant en el anillo misterioso.',
      color: '#7f1d1d',
    },
    {
      id: 8,
      nombre: 'Tetris',
      precio: 9.99,
      genero: 'Puzzle',
      descripcion: 'Encaja las piezas y logra la mayor puntuación en el rompecabezas eterno.',
      color: '#a4133c',
    },
  ];
}
