import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-games',
  standalone: true,
  imports: [],
  template: `
    <h3>Los juegos favoritos de {{ username }}</h3>
    <ul>
      @for (game of games; track game.id){
      <li (click)="fav(game.name)">{{ game.name }}</li>
      }
    </ul>
  `,
  styles: ``,
})
export class GamesComponent {
  @Input() username = ''; // Esto permite al componente recibir datos
  @Output() addFavotiteEvent = new EventEmitter<string>(); //Esto es para enviar datos al componente padre

  fav(gameName: string) {
    this.addFavotiteEvent.emit(gameName); //Emitiendo dato al padre, al usar el evento creado
  }

  games = [
    { id: 1, name: 'Uncharted 4' },
    {
      id: 2,
      name: 'Horizon Zero Dawn',
    },
    {
      id: 3,
      name: 'Bloodborne',
    },
  ];
}
