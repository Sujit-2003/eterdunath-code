import { NgClass, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, ReactiveFormsModule, UntypedFormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { WebService } from '../../services/web.service';
import { EncrDecrService } from '../../services/encr-decr-service.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [NgClass, NgIf, ReactiveFormsModule, RouterLink],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {
  loginForm: FormGroup;
  mode = 'dark';
  showPassword = false;
  isLoading = false;

  constructor(
    private fb: UntypedFormBuilder,
    private webService: WebService,
    private encryptDecrypt: EncrDecrService,
    private router: Router
  ) {
    this.mode = document.documentElement.classList.value;
    this.loginForm = this.fb.group({
      emailId: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });

    // Redirect if already logged in
    if (this.webService.getUserDetails()) {
      this.router.navigate(['/home']);
    }
  }

  onSubmitLogin(): void {
    if (this.loginForm.invalid || this.isLoading) return;
    this.isLoading = true;
    const formValue = this.loginForm.value;
    const body = {
      password: this.encryptDecrypt.getencriptData(formValue.password),
      email_id: this.encryptDecrypt.getencriptData(formValue.emailId),
    };
    this.webService.PostNoHeadersWithAlert('userLogin', body).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        if (res.code === 0) {
          this.webService.setUserDetails(res.userDetails);
          this.router.navigate(['/home']);
        }
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }
}
