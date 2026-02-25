import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule, UntypedFormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { WebService } from '../../services/web.service';
import { NgClass } from '@angular/common';
import { NgOtpInputComponent } from 'ng-otp-input';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-otp-verification',
  standalone: true,
  imports: [NgClass, NgOtpInputComponent, ReactiveFormsModule],
  templateUrl: './otp-verification.component.html',
  styleUrl: './otp-verification.component.scss'
})
export class OtpVerificationComponent implements OnInit {
  

  otpForm: FormGroup = new FormGroup({});
  mode = 'dark';
  @Input() token: string = '';
  
  constructor( public modalService: NgbActiveModal, private webService: WebService,
     private fb: UntypedFormBuilder,  private router: Router) {
    
  }

  setForm(): void {
    this.otpForm = this.fb.group({
      otp: ['', Validators.required]
    })
  }

  ngOnInit() {
    this.setForm();
    this.mode = document.documentElement.classList.value;
    console.log(this.token);
  }

  onSubmitOTP(): void {
    const formValue = this.otpForm.value;
    const body = {
      otp: formValue.otp
    };
    this.webService.PostOTPVerification('validateOtp', body, {
      'Authorization': 'Bearer ' + this.token
    }).subscribe((res: any) => {
      if (res.code === 0) {
        this.onClickClose();
      }
    });
  }

  onClickClose() {
    this.modalService.close();
  }

  onRightClick(event: MouseEvent): void {
    // console.log(event)
    event.preventDefault();
  }

  
}

