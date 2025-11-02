import { Component, inject } from '@angular/core';
import { Producto } from '../producto';
import { ProductoService } from '../producto.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-editar-producto',
  imports: [FormsModule],
  templateUrl: './editar-producto.component.html',
})
export class EditarProductoComponent {
  producto: Producto = new Producto();
  id:number;

  private productoService = inject(ProductoService);
  private ruta = inject(ActivatedRoute);
  private enrutador = inject(Router);

  ngOnInit(){
    this.id = this.ruta.snapshot.params['id'];
    this.productoService.ObtenerProductoPorId(this.id).subscribe(
      {
        next:(datos) => this.producto = datos,
        error: (errores:any)=> console.log(errores)
      }
    );
  }

  onSubmit(){
    //Editar producto
    this.guardarProducto();
  }
  guardarProducto() {
    this.productoService.editarProducto(this.id,this.producto).subscribe({
      next  :(datos)=> this.irProdutoLista(),
      error: (errores:any) => console.log(errores)
    });

  }
  irProdutoLista(){
    this.enrutador.navigate(['/productos']);
  }
}
