import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class ContactComponent {
  private fb   = inject(FormBuilder);
  private data = inject(PortfolioDataService);

  readonly profile    = this.data.profile;
  readonly formStatus = signal<FormStatus>('idle');

  readonly contactForm = this.fb.group({
    name:    ['', [Validators.required, Validators.minLength(2)]],
    email:   ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.minLength(5)]],
    message: ['', [Validators.required, Validators.minLength(20)]]
  });

  readonly contactInfo = [
    { icon: 'bi-envelope-fill',  label: 'Email',    value: 'sheterohan1471@gmail.com', link: 'mailto:sheterohan1471@gmail.com', color: '#6c63ff' },
    { icon: 'bi-geo-alt-fill',   label: 'Location', value: 'Pune, Maharashtra, India', link: null,                               color: '#00d4ff' },
    { icon: 'bi-linkedin',       label: 'LinkedIn', value: 'linkedin.com/in/rohanshete',link: 'https://linkedin.com/in/rohanshete',color: '#0077b5' },
    { icon: 'bi-github',         label: 'GitHub',   value: 'github.com/rohanshete',    link: 'https://github.com/rohanshete',   color: '#333' }
  ];

  isInvalid(field: string): boolean {
    const ctrl = this.contactForm.get(field);
    return !!(ctrl?.invalid && (ctrl?.dirty || ctrl?.touched));
  }

  getError(field: string): string {
    const ctrl = this.contactForm.get(field);
    if (!ctrl?.errors) return '';
    if (ctrl.errors['required'])  return 'This field is required';
    if (ctrl.errors['email'])     return 'Enter a valid email address';
    if (ctrl.errors['minlength']) {
      const min = ctrl.errors['minlength'].requiredLength;
      return `Minimum ${min} characters required`;
    }
    return '';
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.formStatus.set('loading');

    // Simulate API call – replace with .NET Web API later
    setTimeout(() => {
      this.formStatus.set('success');
      this.contactForm.reset();
      setTimeout(() => this.formStatus.set('idle'), 5000);
    }, 1500);
  }

  resetForm() {
    this.contactForm.reset();
    this.formStatus.set('idle');
  }
}
