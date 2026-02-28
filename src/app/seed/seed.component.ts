import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SeedService } from '../core/seed/seed.service';

@Component({
  selector: 'app-seed',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding: 16px">
      <h2>Seed Dummy Data</h2>
      <p>This page inserts demo data into the backend for local testing.</p>
      <button (click)="seed()" [disabled]="loading">
        {{ loading ? 'Seeding…' : 'Run Seeder' }}
      </button>

      <p *ngIf="message" style="margin-top: 12px; color: green;">
        {{ message }}
      </p>
      <p *ngIf="error" style="margin-top: 12px; color: red;">
        {{ error }}
      </p>
    </div>
  `
})
export class SeedComponent {
  loading = false;
  message = '';
  error = '';

  constructor(private seedService: SeedService) {}

  async seed(): Promise<void> {
    this.loading = true;
    this.message = '';
    this.error = '';

    try {
      await this.seedService.runAll();
      this.message = 'Seeding finished successfully.';
    } catch (e) {
      console.error('Seed error', e);
      this.error = 'Seeding failed. Check console / backend logs.';
    } finally {
      this.loading = false;
    }
  }
}

