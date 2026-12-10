import {Component, computed, inject, signal} from '@angular/core';
import {
  AlertController,
  IonAccordion,
  IonAccordionGroup,
  IonButton, IonButtons,
  IonCol,
  IonContent, IonFab, IonFabButton,
  IonGrid,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonList, IonModal,
  IonNote,
  IonRow,
  IonSelect,
  IonSelectOption,
  IonSpinner, IonTextarea,
  IonTitle,
  IonToolbar,
  ViewWillEnter
} from '@ionic/angular';
import {EstadoVacioComponent} from '../../componentes/estado-vacio/estado-vacio.component';
import {TarjetaFamiliaComponent} from "../../componentes/tarjeta-familia/tarjeta-familia.component";
import {FamiliaDato, FamiliaRequest, FiltroFamilias, TipoOrganismoRef} from "../../modelos/familia";
import {FamiliaService} from "../../servicios/familia-service";
import {finalize} from "rxjs";
import {FormsModule} from "@angular/forms";
import {AvisoService} from "../../servicios/aviso-service";

@Component({
  selector: 'app-familias',
  templateUrl: './familias.page.html',
  styleUrls: ['./familias.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonList, TarjetaFamiliaComponent, EstadoVacioComponent, IonAccordionGroup, IonItem, IonAccordion, IonIcon, IonLabel, IonGrid, IonRow, IonCol, IonInput, IonSelect, IonSelectOption, IonNote, IonButton, FormsModule, IonSpinner, IonFab, IonFabButton, IonModal, IonButtons, IonTextarea],
})
export class FamiliasPage implements ViewWillEnter {

  private service: FamiliaService = inject(FamiliaService);
  private avisoService = inject(AvisoService);

  //Familias
  familias = signal<FamiliaDato[]>([]);
  cargando = signal(true);
  error = signal(false);


  // //Tipos de Organismos
  tipos = signal<TipoOrganismoRef[]>([]);

  // //Los filtros de búsqueda -> 1 signal por filtro para ver los cambios
  nombre = signal('');
  orden = signal('');
  idTipo = signal<number | null>(null);

  // //El Objeto filtro con los tres cambios completos
  filtro = computed<FiltroFamilias>(() => ({
    nombre: this.nombre().trim(),
    orden: this.orden().trim(),
    idTipo: this.idTipo(),
  }));

  // //Estado para saber si estamos filtrando
  filtrando = computed(() => {
    const f = this.filtro();
    console.log(f);
    return f.nombre !== '' || f.orden !== '' || f.idTipo !== null;
  });


  // //Acciones
  cargado = signal<boolean>(true);
  limpiar = signal<boolean>(false);


  //MODAL
  modalAbierto = signal(false);
  guardando = signal(false);
  errorFormulario = signal('');
  erroresCampo = signal<Record<string, string>>({});
  formulario: FamiliaRequest = this.vacio();

  //EDICIÓN
  idEditando: number | null = null;


  //Controlador de Alertas Ionic
  private alertCtrl = inject(AlertController);


  ionViewWillEnter() {
    this.cargarFamilias();
    this.cargarTiposOrganismo();

  }

  cargarFamilias() {
    this.cargando.set(true);
    this.error.set(false);

    this.service.consultarFamulias().pipe(
      finalize(() => this.cargando.set(false)),
    ).subscribe({
      next: datos => {
        this.familias.set(datos);
        console.log(datos);
      },
      error: (err) => {
        this.error.set(true);
        console.log(err)
      }
    });
  }

  buscar() {
    this.service.filtrarFamilias(this.filtro()).subscribe({
      next: datos => {
        console.log(datos);
        this.familias.set(datos);
      },
      error: (err) => console.log(err)
    })

  }


  cargarTiposOrganismo() {
    this.service.consultarOrganismos().subscribe({
      next: datos => {
        console.log(datos);
        this.tipos.set(datos);
      }
    })
  }


  limpiarFiltros() {
    this.nombre.set('');
    this.orden.set('');
    this.idTipo.set(null);
    this.cargarFamilias();
  }

  reintentar() {
    if (this.filtrando()) {
      this.buscar();
    } else {
      this.cargarFamilias();
    }
  }




  nueva() {
    this.idEditando = null;
    this.formulario = this.vacio();
    this.errorFormulario.set('');
    this.erroresCampo.set({});
    this.modalAbierto.set(true);
  }

  guardar() {
    this.guardando.set(true);
    this.errorFormulario.set('');
    this.erroresCampo.set({});

    const peticion = this.idEditando === null
      ? this.service.crear(this.formulario)
      : this.service.actualizar(this.idEditando, this.formulario);

    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.modalAbierto.set(false);
        this.reintentar();
        this.avisoService.exito(this.idEditando === null
          ? 'Se ha creado la familia correctamente'
          : 'Se han guardado los cambios');
      },
      error: err => {
        this.guardando.set(false);
        this.errorFormulario.set(err.error?.detail ?? 'No se ha podido guardar la familia');
        this.erroresCampo.set(err.error?.errores ?? {});
      },
    });
  }


  vacio(): FamiliaRequest {
    return {nombre: '', orden: '', idOrganismo: 1, descripcion: ''};
  }


  async confirmarBorrado(f: FamiliaDato) {
    const alerta = await this.alertCtrl.create({
      header: `¿Borrar ${f.nombre}?`,
      message: 'Esta acción no se puede deshacer.',
      buttons: [
        {text: 'Cancelar', role: 'cancel'},
        {text: 'Borrar', role: 'destructive', handler: () => this.borrarFamilia(f)},
      ],
    });
    await alerta.present();
  }

  borrarFamilia(f: FamiliaDato) {
    this.service.borrar(f.id).subscribe({
      next: () => {
        this.cargarFamilias();
        this.avisoService.exito(`${f.nombre} se ha borrado`);
      },
      error: err => this.avisoService.errorApi(err, 'No se ha podido borrar la familia'),
    });
  }


  editar(f: FamiliaDato) {
    this.idEditando = f.id;
    this.formulario = {
      nombre: f.nombre,
      orden: f.orden ?? '',
      idOrganismo: f.tipoOrganismo.id,
      descripcion: f.descripcion ?? '',
    };
    this.errorFormulario.set('');
    this.erroresCampo.set({});
    this.modalAbierto.set(true);
  }


}
