import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

interface PressureResponse {
  city: string;
  time: string;
  pressure_msl_hpa: number;
  surface_pressure_hpa: number;
  temperature_c: number;
  source: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <main class="page">
      <section class="card">
        <h1>App B - Cisnienie w Warszawie</h1>
        <p>Aktualne dane meteorologiczne dla Warszawy.</p>

        <button type="button" (click)="refresh()" [disabled]="loading">
          {{ loading ? 'Odswiezanie...' : 'Odswiez dane' }}
        </button>

        <p class="error" *ngIf="error">{{ error }}</p>

        <div *ngIf="result" class="result">
          <p><strong>Miasto:</strong> {{ result.city }}</p>
          <p><strong>Czas pomiaru:</strong> {{ result.time }}</p>
          <p><strong>Cisnienie (MSL):</strong> {{ result.pressure_msl_hpa }} hPa</p>
          <p><strong>Cisnienie powierzchniowe:</strong> {{ result.surface_pressure_hpa }} hPa</p>
          <p><strong>Temperatura:</strong> {{ result.temperature_c }} C</p>
          <p><strong>Zrodlo:</strong> {{ result.source }}</p>
        </div>
      </section>
    </main>
  `,
  styles: `
    .page { min-height: 100vh; display: grid; place-items: center; background: #f3f7f6; margin: 0; font-family: Arial, sans-serif; }
    .card { width: min(560px, 92vw); background: #fff; border: 1px solid #cce7df; border-radius: 12px; padding: 20px; }
    h1 { margin-top: 0; }
    button { margin: 12px 0; padding: 10px 12px; border-radius: 8px; border: 0; background: #0f766e; color: #fff; font-weight: 600; cursor: pointer; }
    .error { color: #b91c1c; }
    .result { background: #ecfeff; border: 1px solid #99f6e4; border-radius: 8px; padding: 12px; }
  `,
})
export class AppComponent {
  private readonly apiBase = 'http://localhost:8002';

  loading = false;
  error = '';
  result: PressureResponse | null = null;

  constructor(private readonly http: HttpClient) {
    this.refresh();
  }

  refresh(): void {
    if (this.loading) {
      return;
    }

    this.loading = true;
    this.error = '';

    this.http.get<PressureResponse>(`${this.apiBase}/api/pressure/warsaw`).subscribe({
      next: (data) => {
        this.result = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.detail ?? 'Nie udalo sie pobrac cisnienia.';
        this.loading = false;
      },
    });
  }
}
