import {Component, computed, inject, input, output} from '@angular/core';
import {IonButton, IonIcon, IonItem, IonLabel, IonNote} from '@ionic/angular';
import {FamiliaDato} from '../../modelos/familia';
import {TIPOS_ORGANISMO} from '../../datos/catalogos';
import {MiniaturaComponent} from '../miniatura/miniatura.component';
import {FamiliaService} from "../../servicios/familia-service";
import {AvisoService} from "../../servicios/aviso-service";

/** Una fila de la lista de familias. Solo muestra: recibe la familia con input(). */
@Component({
  selector: 'app-tarjeta-familia',
  templateUrl: './tarjeta-familia.component.html',
  styleUrls: ['./tarjeta-familia.component.scss'],
  imports: [IonItem, IonLabel, IonNote, MiniaturaComponent, IonIcon, IonButton],
})
export class TarjetaFamiliaComponent {
  familia = input.required<FamiliaDato>();
  borrar = output<FamiliaDato>();
  editar = output<FamiliaDato>();

  private service = inject(FamiliaService);
  private avisoService = inject(AvisoService);


  icono = computed(() =>
    TIPOS_ORGANISMO.find(t => t.codigo === this.familia().tipoOrganismo.codigo)?.icono ?? 'help-outline'
  );


  borrarFamilia(id:number){
    this.service.borrar(id).subscribe({
      next: value => {
        console.log("borrado");
        this.avisoService.exito("Familia borrada correctamente");
      }

    })
  }


}
