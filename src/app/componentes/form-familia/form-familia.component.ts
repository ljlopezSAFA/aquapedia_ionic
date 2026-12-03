import { Component, computed, inject, input, OnInit, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonInput, IonItem, IonLabel, IonSegment,
         IonSegmentButton, IonSpinner, IonText, IonTextarea, IonTitle, IonToolbar } from '@ionic/angular';
import { TIPOS_ORGANISMO } from '../../datos/catalogos';
import {FamiliaDato, FamiliaRequest} from "../../modelos/familia";

/**
 * Formulario de familia para crear y editar. Va dentro de un ion-modal.
 *
 * No llama a la API: cuando el formulario es válido, ENTREGA el objeto FamiliaRequest
 * con el output «guardar», y la página es quien llama al servicio. Así el formulario
 * sirve igual para crear que para editar, y la conexión con la API está en un solo sitio.
 *
 *   <app-form-familia [familia]="enEdicion()" [guardando]="guardando()" [error]="errorForm()"
 *                     (guardar)="guardar($event)" (cancelar)="cerrarModal()" />
 */
@Component({
  selector: 'app-form-familia',
  templateUrl: './form-familia.component.html',
  styleUrls: ['./form-familia.component.scss'],
  host: { class: 'ion-page' },        // para que cabecera y contenido se coloquen bien dentro del modal
  imports: [ReactiveFormsModule, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent, IonInput,
            IonTextarea, IonSegment, IonSegmentButton, IonLabel, IonIcon, IonSpinner, IonText, IonItem],
})
export class FormFamiliaComponent implements OnInit {
  private fb = inject(NonNullableFormBuilder);

  familia = input<FamiliaDato | null>(null);   // null = nueva
  guardando = input(false);                     // la página lo pone a true mientras llama a la API
  error = input('');                            // mensaje del servidor (409, sin conexión…)

  guardar = output<FamiliaRequest>();
  cancelar = output<void>();

  readonly TIPOS = TIPOS_ORGANISMO;
  modoEdicion = computed(() => this.familia() !== null);

  form = this.fb.group({
    idOrganismo: [1, Validators.required],
    // Los nombres de familia son una sola palabra en latín con mayúscula inicial: Cichlidae, Araceae…
    nombre: ['', [Validators.required, Validators.maxLength(100), Validators.pattern(/^[A-Z][a-z]+$/)]],
    orden: ['', [Validators.maxLength(100), Validators.pattern(/^([A-Z][a-z]+)?$/)]],
    descripcion: ['', Validators.maxLength(500)],
  });

  /** Al editar, rellena el formulario con la familia (el input ya tiene valor en ngOnInit) */
  ngOnInit() {
    const f = this.familia();
    if (!f) return;
    this.form.patchValue({
      idOrganismo: f.tipoOrganismo.id,
      nombre: f.nombre,
      orden: f.orden ?? '',
      descripcion: f.descripcion ?? '',
    });
  }

  enviar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();             // enseña todos los errores a la vez
      return;
    }
    this.guardar.emit(this.aPeticion());
  }

  /** Formulario → JSON que espera la API (textos vacíos → null) */
  private aPeticion(): FamiliaRequest {
    const v = this.form.getRawValue();
    return {
      nombre: v.nombre.trim(),
      orden: v.orden.trim() || null,
      idOrganismo: v.idOrganismo,
      descripcion: v.descripcion.trim() || null,
    };
  }

  /** Mensaje de error de cada campo según la regla que falla */
  errorDe(campo: 'nombre' | 'orden' | 'descripcion'): string {
    const c = this.form.controls[campo];
    if (c.hasError('required')) return 'Obligatorio';
    if (c.hasError('maxlength')) return `Como mucho ${c.errors?.['maxlength'].requiredLength} caracteres`;
    if (c.hasError('pattern')) return 'Una sola palabra en latín, con la inicial en mayúscula';
    return '';
  }
}
