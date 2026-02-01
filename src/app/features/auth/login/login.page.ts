import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../../core/auth/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.page.html',
  styleUrl: './login.page.scss',
})
export class LoginPage {

    readonly form;
    isLoading = false;
    errorMessage = '';

    private readonly auth = inject(AuthService);
    
    constructor(private readonly fb: FormBuilder) {

        this.form = this.fb.nonNullable.group({
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        });
    }

    submit(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }

        this.isLoading = true;
        this.errorMessage = '';

        this.auth.login(this.form.getRawValue()).subscribe({
            error: () => {
            this.errorMessage = 'Email ou senha inválidos';
            this.isLoading = false;
            }
        });
    }
}
