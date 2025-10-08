import { Injectable } from '@angular/core';
import { Perro } from '../interfaces/perro';

@Injectable({
  providedIn: 'root'
})
export class PerrosServiceService {
  getPerro() {
    throw new Error('Method not implemented.');
  }
    perros: Perro[] =[
    {
      imagen: 'assets/beagle.jpg',
      nombre: 'Biggie',
      edad: '1 año',
      raza: 'Beagle',
      descripcion: ['Fotogenico', 'Amigable', 'Estomago Delicado']
    },
    {
      imagen: 'assets/bulldogge.jpg',
      nombre: 'Maximus',
      edad: '2 años',
      raza: 'Bulldogge',
      descripcion: ['Activo', 'Jugeton', 'Come mucho']
    },
    {
      imagen: 'assets/Pug.jpg',
      nombre: 'Chaton',
      edad: '2 años',
      raza: 'Pug',
      descripcion: ['Ruidoso', 'Narizon', 'Dormilon']
    },
    {
      imagen: 'assets/retreiver.jpg',
      nombre: 'Cocoa',
      edad: '3 años',
      raza: 'Retriever',
      descripcion: ['Suelta mucho pelaje', 'Ex-Perro Cazador', 'Amigable con otros perros']
    },
  ];
  constructor() { }

getPerros(): Perro[] {
  return this.perros;
}
}
