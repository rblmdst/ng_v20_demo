import { RedirectFunction, Routes } from '@angular/router';
import { Home } from './home';
import { Engineering } from './engineering';
import { Business } from './business';
import { Role } from './role';
import { inject } from '@angular/core';
import { Team } from './team';
import { RoleApi } from './role-api';
import { catchError, map, of } from 'rxjs';

const redirectoToTeamPage: RedirectFunction = ({ params }) => {
  const { id } = params;
  const roleService = inject(Role);
  if (roleService.isBusiness(id)) {
    return `business/${id}`;
  }
  if (roleService.isEngineering(id)) {
    return `engineering/${id}`;
  }
  return `default-team/${id}`;
};

const asyncRedirectoToTeamPage: RedirectFunction = ({ params }) => {
  const { id } = params;
  const roleService = inject(RoleApi);

  return roleService.getTeamRole(id).pipe(
    map(({ role }) => `${role}/${id}`),
    catchError(() => of(`default-team/${id}`))
  );
};

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', component: Home },
  {
    path: 'team/:id',
    providers: [Role],
    // component: Team,
    redirectTo: asyncRedirectoToTeamPage,
  },
  { path: 'default-team/:id', component: Team },
  { path: 'engineering/:id', component: Engineering },
  { path: 'business/:id', component: Business },
];
