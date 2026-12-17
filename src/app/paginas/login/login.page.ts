import {Component, inject} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {
  IonContent,
  IonInput,
  IonInputPasswordToggle,
  IonButton,
  IonIcon,
  IonRouterLink,
  ViewWillEnter
} from '@ionic/angular';
import { MarcaComponent } from '../../componentes/marca/marca.component';
import {LoginRequest} from "../../modelos/usuario";
import {LoginService} from "../../servicios/login-service";
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [IonContent, IonInput, IonInputPasswordToggle, IonButton, IonIcon, RouterLink, IonRouterLink,
    MarcaComponent, FormsModule],
})
export class LoginPage implements ViewWillEnter{
  sinFoto = false;


  loginForm: LoginRequest = {
    "email": '',
    "password": '',
  };

  loginService: LoginService = inject(LoginService);
  router: Router = inject(Router);


  ionViewWillEnter(): void {

  }


  login(){
    this.loginService.hacerLogin(this.loginForm).subscribe({
      next: data => {
        console.log(data.token);
        localStorage.setItem("token", data.token);
        this.router.navigate(['/app/especies']);
      },
      error: error => {
        console.log(error);
      }
    })
  }











  // login() {
  //   this.loginService.login(this.loginForm).subscribe({
  //     next: () => this.router.navigate(['/app/especies'], { replaceUrl: true }),
  //     error: err => console.log(err),
  //   });
  // }








}
