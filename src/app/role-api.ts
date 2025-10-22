import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

const API_BASE_URL = 'http://localhost:3000';
@Injectable({ providedIn: 'root' })
export class RoleApi {
  private http = inject(HttpClient);

  getTeamRole(teamId: string) {
    return this.http.get<{role: string}>(`${API_BASE_URL}/team-role/${teamId}`);
  }
}
