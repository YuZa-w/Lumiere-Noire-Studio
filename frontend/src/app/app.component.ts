import { AsyncPipe, DecimalPipe, NgFor, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { StudioApiService } from './studio-api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AsyncPipe, DecimalPipe, NgFor, NgIf, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  private readonly api = inject(StudioApiService);
  private readonly fb = inject(FormBuilder);

  readonly projects$ = this.api.getProjects();
  readonly services$ = this.api.getServices();
  readonly stats = [
    { value: '12h', label: 'installation lumiere' },
    { value: '4K+', label: 'assets livres' },
    { value: '18', label: 'maisons accompagnees' }
  ];
  readonly steps = ['Brief', 'Moodboard', 'Shooting', 'Retouche', 'Livraison'];

  statusMessage = '';
  isSending = false;

  readonly contactForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    brand: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    projectType: ['Campagne photo', Validators.required],
    message: ['', [Validators.required, Validators.minLength(12)]]
  });

  submitBrief(): void {
    if (this.contactForm.invalid || this.isSending) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSending = true;
    this.api.sendContact(this.contactForm.getRawValue()).subscribe({
      next: ({ message }) => {
        this.statusMessage = message;
        this.contactForm.reset({
          name: '',
          brand: '',
          email: '',
          projectType: 'Campagne photo',
          message: ''
        });
        this.isSending = false;
      },
      error: () => {
        this.statusMessage = 'Impossible d envoyer le brief pour le moment.';
        this.isSending = false;
      }
    });
  }
}
