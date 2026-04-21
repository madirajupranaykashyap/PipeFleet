import { Component, inject, OnInit } from '@angular/core';
import { Container } from '../../models/containers';
import { CommonModule, KeyValuePipe } from '@angular/common';
import { ApiService } from '../../service/api.service';

@Component({
  selector: 'app-home',
  imports: [KeyValuePipe, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.less',
})
export class HomeComponent implements OnInit {
  containers: Container[] = [];
  loading = false;
  error = '';

  api = inject(ApiService);

  ngOnInit(): void {
  }

  refresh(): void {
    this.loading = false;
    this.error = '';
    this.api.listContainers().subscribe({
      next: (data) => {
        this.containers = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.error ?? "Unable to fetch containers";
        this.loading = false;
      }
    });
  }

  restart(id: string): void {
    this.api.restartContainer(id).subscribe({
      next: () => this.refresh(),
      error: (err) => {
        this.error = err?.error?.error ?? 'Failed to restart container';
      }
    })
  }

  stop(id: string): void {
    this.api.stopContainer(id).subscribe({
      next: () => this.refresh(),
      error: (err) => {
        this.error = err?.error?.error ?? 'Failed to stop container';
      }
    })
  }

  remove(id: string): void {
    this.api.removeContainer(id).subscribe({
      next: () => this.refresh(),
      error: (err) => {
        this.error = err?.error?.error ?? 'Failed to remove container';
      }
    })
  }

  get statusCounts(): Record<string, number> {
    return this.containers.reduce<Record<string, number>>((acc, c) => {
      acc[c.status] = (acc[c.status] ?? 0) + 1;
      return acc;
    }, {});
  }
}
