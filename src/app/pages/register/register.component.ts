import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {

  form: FormGroup;
  loading = false;
  error = '';

  sectors = [
    'Transport & Logistique',
    'Industrie manufacturière',
    'Aéronautique'
  ];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
this.form = this.fb.group({
  name: ['', Validators.required],
  email: ['', [Validators.required, Validators.email]],
  password: ['', [Validators.required, Validators.minLength(6)]],
  companyName: ['', Validators.required],
  address: [''],
  phone: ['']
});
  }

  submit() {
    if (this.form.invalid) return;

    this.loading = true;
    this.error = '';

    this.authService.register(this.form.value).subscribe({
      next: () => {
        this.loading = false;
        // Navigation déjà gérée dans AuthService via tap()
      },
      error: (err) => {
        console.error('Register error:', err);
        this.error = err?.error?.error || 'Une erreur est survenue.';
        this.loading = false;
      }
    });
  }
}