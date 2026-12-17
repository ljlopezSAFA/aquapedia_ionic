


import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import {LoginService} from "../servicios/login-service";

export const authGuard: CanActivateFn = () => {

  const authService = inject(LoginService);
  const router = inject(Router);



  if (authService.isAuthenticated) {
    return true;
  } else {
    return router.createUrlTree(['/auth/login']);
  }
};
