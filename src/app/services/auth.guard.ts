import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { WebService } from './web.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(WebService);
  const router = inject(Router);
  const user = authService.getUserDetails();
  if (!user) {
    router.navigate(['/login']);
    return false;
  }
  return true;
};
