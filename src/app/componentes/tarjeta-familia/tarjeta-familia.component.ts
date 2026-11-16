import {Component, Input, OnInit} from '@angular/core';
import {Familia} from "../../modelos/familia";
import {IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle} from "@ionic/angular";

@Component({
  selector: 'app-tarjeta-familia',
  templateUrl: './tarjeta-familia.component.html',
  styleUrls: ['./tarjeta-familia.component.scss'],
  imports: [
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent
  ],
})
export class TarjetaFamiliaComponent  implements OnInit {

  @Input() familia!: Familia;

  constructor() { }

  ngOnInit() {}

}
