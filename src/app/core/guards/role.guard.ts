import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TokenService } from '../services/token.service';
export const roleGuard: CanActivateFn = (route) => {

  const tokenService = inject(TokenService);
  const router = inject(Router);

  const expectedRole = route.data['role'];

  const role = tokenService.getRole();

  if (!tokenService.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }

  if (role === expectedRole) {
    return true;
  }

  // ❌ si mauvais rôle
  return router.createUrlTree(['/dashboard']);
};