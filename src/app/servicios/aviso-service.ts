import { inject, Service } from '@angular/core';
import { ToastButton, ToastController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { checkmarkCircle, closeCircle, warning, informationCircle, close } from 'ionicons/icons';


export type TipoAviso = 'exito' | 'error' | 'aviso' | 'info';


export interface OpcionesAviso {
  titulo?: string;
  duracion?: number;                          // en milisegundos
  posicion?: 'top' | 'middle' | 'bottom';
  accion?: { texto: string; alPulsar: () => void };
}


const TIPOS: Record<TipoAviso, { icono: string; titulo: string; duracion: number }> = {
  exito: { icono: 'checkmark-circle',   titulo: 'Hecho',           duracion: 2500 },
  error: { icono: 'close-circle',       titulo: 'Algo ha fallado', duracion: 4000 },
  aviso: { icono: 'warning',            titulo: 'Atención',        duracion: 3500 },
  info:  { icono: 'information-circle', titulo: 'Información',     duracion: 3000 },
};

@Service()
export class AvisoService {
  private toastCtrl = inject(ToastController);

  constructor() {
    addIcons({ checkmarkCircle, closeCircle, warning, informationCircle, close });
  }


  exito(mensaje: string, opciones?: OpcionesAviso) { return this.mostrar('exito', mensaje, opciones); }
  error(mensaje: string, opciones?: OpcionesAviso) { return this.mostrar('error', mensaje, opciones); }
  aviso(mensaje: string, opciones?: OpcionesAviso) { return this.mostrar('aviso', mensaje, opciones); }
  info(mensaje: string, opciones?: OpcionesAviso)  { return this.mostrar('info', mensaje, opciones); }


  errorApi(err: any, porDefecto = 'No se ha podido completar la operación') {
    return this.error(err?.error?.detail ?? porDefecto, {
      titulo: err?.error?.title ?? 'Algo ha fallado',
    });
  }


  async mostrar(tipo: TipoAviso, mensaje: string, opciones: OpcionesAviso = {}) {
    // Si ya hay un aviso en pantalla, se quita para no amontonarlos
    await this.toastCtrl.dismiss().catch(() => {});

    const config = TIPOS[tipo];

    const botones: ToastButton[] = [];
    if (opciones.accion) {
      botones.push({ text: opciones.accion.texto, handler: opciones.accion.alPulsar });
    }
    botones.push({ icon: 'close', role: 'cancel' });

    const toast = await this.toastCtrl.create({
      header: opciones.titulo ?? config.titulo,
      message: mensaje,
      icon: config.icono,
      duration: opciones.duracion ?? config.duracion,
      position: opciones.posicion ?? 'bottom',
      cssClass: ['aviso', `aviso-${tipo}`],
      buttons: botones,
      swipeGesture: 'vertical',
    });

    await toast.present();
  }
}
