import { Component } from '@angular/core';
import { GamesComponent } from '../games/games.component';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [GamesComponent],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  username = "midudev";
  isLoggedIn = false; //Esto ya funciona como estado, pues al cambiar su valor, la parte del componente afectada y hacia abajo se re-renderiza
  favGame = "";

  getFavorite(gameName: string){
    this.favGame = gameName;

  }

  greet(){
    alert("Hola");
  }
}
