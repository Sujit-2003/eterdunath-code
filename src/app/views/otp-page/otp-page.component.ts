import { NgClass, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule, UntypedFormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { WebService } from '../../services/web.service';
import { NgOtpInputComponent } from 'ng-otp-input';

@Component({
  selector: 'app-otp-page',
  standalone: true,
  imports: [NgClass, NgIf, ReactiveFormsModule, RouterLink, NgOtpInputComponent],
  templateUrl: './otp-page.component.html',
  styleUrl: './otp-page.component.scss'
})
export class OtpPageComponent implements OnInit {
  otpForm: FormGroup;
  mode = 'dark';
  token = '';
  isLoading = false;

  constructor(
    private fb: UntypedFormBuilder,
    private webService: WebService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.mode = document.documentElement.classList.value;
    this.otpForm = this.fb.group({
      otp: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.token = params['token'] || '';
      if (!this.token) {
        this.router.navigate(['/register']);
      }
    });
  }

  onSubmitOTP(): void {
    if (this.otpForm.invalid || this.isLoading) return;
    this.isLoading = true;
    const body = { otp: this.otpForm.value.otp };
    this.webService.PostOTPVerification('validateOtp', body, {
      'Authorization': 'Bearer ' + this.token
    }).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        if (res.code === 0) {
          this.router.navigate(['/login']);
        }
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
}
