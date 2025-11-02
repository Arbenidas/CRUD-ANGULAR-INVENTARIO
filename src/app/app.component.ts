import { Component } from '@angular/core';
import { ProductoListaComponent } from "./producto-lista/producto-lista.component";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterModule], 
  templateUrl: './app.component.html',
})
export class AppComponent {
  title = 'inventario-app';
}
