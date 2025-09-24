import { Component } from '@angular/core';

@Component({
  selector: 'app-comments',
  standalone: true,
  imports: [],
  template: `
    <h3>Comentarios de la publicación</h3>
    <img
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsgbWK9p1blSqX2AI8fYI9jtgtVwtRXWsOhw&s"
      alt=""
    />
    <p>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid adipisci
      beatae unde explicabo numquam exercitationem quisquam ducimus commodi
      magnam aut.
    </p>
  `,
  styles: `
  img{
    width: 100%;
    height: auto;
  }
  
  `,
})
export class CommentsComponent {}
