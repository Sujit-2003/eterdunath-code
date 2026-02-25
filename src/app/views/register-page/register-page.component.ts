import { NgClass, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, ReactiveFormsModule, UntypedFormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { WebService } from '../../services/web.service';
import { EncrDecrService } from '../../services/encr-decr-service.service';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [NgClass, NgIf, ReactiveFormsModule, RouterLink],
  templateUrl: './register-page.component.html',
  styleUrl: './register-page.component.scss'
})
export class RegisterPageComponent {
  registerForm: FormGroup;
  mode = 'dark';
  showPassword = false;
  showConfirmPassword = false;
  isLoading = false;
  masterData: any;

  constructor(
    private fb: UntypedFormBuilder,
    private webService: WebService,
    private encryptDecrypt: EncrDecrService,
    private router: Router
  ) {
    this.mode = document.documentElement.classList.value;
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      mobileNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      emailId: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
      registerCheck: [false, Validators.requiredTrue]
    });

    this.webService.masterData$.subscribe((res: any) => {
      this.masterData = res;
    });

    if (this.webService.getUserDetails()) {
      this.router.navigate(['/home']);
    }
  }

  get passwordMismatch(): boolean {
    const pass = this.registerForm.get('password')?.value;
    const confirm = this.registerForm.get('confirmPassword')?.value;
    return confirm && pass !== confirm;
  }

  onSubmitRegister(): void {
    if (this.registerForm.invalid || this.isLoading || this.passwordMismatch) return;
    this.isLoading = true;
    const formValue = this.registerForm.value;
    const body = {
      username: this.encryptDecrypt.getencriptData(formValue.name),
      password: this.encryptDecrypt.getencriptData(formValue.password),
      cnumber: this.encryptDecrypt.getencriptData(formValue.mobileNumber),
      email_id: this.encryptDecrypt.getencriptData(formValue.emailId)
    };
    this.webService.PostNoHeadersWithAlert('userRegistration', body).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        if (res.code === 0) {
          this.router.navigate(['/otp-verification'], {
            queryParams: { token: res.userDetails.auth_token }
          });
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

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }
}
