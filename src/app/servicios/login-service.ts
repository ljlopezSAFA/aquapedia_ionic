import {inject, Service} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {LoginRequest, LoginResponse, UsuarioDatos} from "../modelos/usuario";
import {BehaviorSubject, Observable, tap} from "rxjs";

@Service()
export class LoginService {

  private http = inject(HttpClient);

  private usuarioDatos = new BehaviorSubject<UsuarioDatos | null>(null);

  usuarioDatos$: Observable<UsuarioDatos | null> = this.usuarioDatos.asObservable();



  constructor() {
    this.loadUserProfileOnStartup();
  }



  private loadUserProfileOnStartup(): void {
    const token = localStorage.getItem('token');
    if (token) {
      this.http.get<UsuarioDatos>('/api/usuario/me').subscribe({
        next: user => this.usuarioDatos.next(user),
        error: () => this.logout()
      });
    }
  }


  hacerLogin(dto: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>('/api/usuario/login', dto).pipe(
      tap(res => {
        localStorage.setItem('token', res.token);
        this.loadUserProfileOnStartup();
      })
    );
  }


  logout(): void {
    localStorage.removeItem('token');
    this.usuarioDatos.next(null);
  }


  get isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

}
