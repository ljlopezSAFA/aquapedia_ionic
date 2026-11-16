import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {IonContent, IonHeader, IonTitle, IonToolbar} from '@ionic/angular';
import {Familia} from "../../modelos/familia";
import {FAMILIAS} from "../../datos/familias";
import {TarjetaFamiliaComponent} from "../../componentes/tarjeta-familia/tarjeta-familia.component";

@Component({
  selector: 'app-familias',
  templateUrl: './familias.page.html',
  styleUrls: ['./familias.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, TarjetaFamiliaComponent]
})
export class FamiliasPage implements OnInit {

  familias: Familia[] = FAMILIAS;


  constructor() { }

  ngOnInit() {


  }

}
