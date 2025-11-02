import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Producto } from '../producto';
import { ProductoService } from '../producto.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-agregar-producto',
  imports: [FormsModule],
  templateUrl: './agregar-producto.component.html',
})
export class AgregarProductoComponent {
  producto: Producto = new Producto();

  private productoService = inject(ProductoService);

  private enrutador = inject(Router);

  onSubmit(){
    this.guardarProducto();
  }


  guardarProducto() {
    this.productoService.agregarProducto(this.producto).subscribe({
      next:(datos) =>{
        this.irListaProductos();
      },
      error: (error:any)=>{console.log(error)}
    });
    }


  irListaProductos() {
    this.enrutador.navigate(['/productos']);
  }
}
