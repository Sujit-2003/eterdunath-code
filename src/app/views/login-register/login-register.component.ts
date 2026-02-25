import { NgClass } from '@angular/common';
import { Component, inject, Input, TemplateRef } from '@angular/core';
import { FormGroup, ReactiveFormsModule, UntypedFormBuilder, Validators } from '@angular/forms';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { WebService } from '../../services/web.service';
import { EncrDecrService } from '../../services/encr-decr-service.service';
import { Router } from '@angular/router';
import { OtpVerificationComponent } from '../otp-verification/otp-verification.component';

@Component({
  selector: 'app-login-register',
  standalone: true,
  imports: [NgClass, ReactiveFormsModule],
  templateUrl: './login-register.component.html',
  styleUrl: './login-register.component.scss'
})
export class LoginRegisterComponent {

  @Input() redirectUrl: string = '/';

  selected = 'login';
  loginForm: FormGroup = new FormGroup({});
  registerForm: FormGroup = new FormGroup({});
  mode = 'dark';
  masterData: any;

  constructor( public modalService: NgbActiveModal, private webService: WebService, public activeModal: NgbModal,
     private fb: UntypedFormBuilder, private encryptDecrypt: EncrDecrService, private router: Router) {
    this.setForm();
    this.mode = document.documentElement.classList.value;
    this.webService.masterData$.subscribe((res: any) => {
      this.masterData = res;
    });
  }

  setForm(): void {
    this.loginForm = this.fb.group({
      emailId: ['', Validators.required],
      password: ['', Validators.required]
    });
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      mobileNumber: ['', Validators.required],
      emailId: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      registerCheck: ['', Validators.required] 
    })
  }

  onSubmitLogin(): void {
    const formValue = this.loginForm.value;
    const body = {
      password: this.encryptDecrypt.getencriptData(formValue.password),
      email_id: this.encryptDecrypt.getencriptData(formValue.emailId),
    };
    this.webService.PostNoHeadersWithAlert('userLogin', body).subscribe((res: any) => {
      if (res.code === 0) {
        this.webService.setUserDetails(res.userDetails);
        this.router.navigate([this.redirectUrl]);
        this.onClickClose();
      }
    });
  }

  onSubmitRegister(): void {
    const formValue = this.registerForm.value;
    const body = {
      username: this.encryptDecrypt.getencriptData(formValue.name),
      password: this.encryptDecrypt.getencriptData(formValue.password),
      cnumber: this.encryptDecrypt.getencriptData(formValue.mobileNumber),
      email_id: this.encryptDecrypt.getencriptData(formValue.emailId)
    };
    this.webService.PostNoHeadersWithAlert('userRegistration', body).subscribe((res: any) => {
      if (res.code === 0) {
        this.onClickClose();
        const modalRef = this.activeModal.open(OtpVerificationComponent, 
          { backdrop: 'static', ariaLabelledBy: 'modal-basic-title', 
            modalDialogClass: 'modal-dialog-centered', windowClass: 'connect-wallet-modal-wrapper'  
          }
        );
        modalRef.componentInstance.token = res.userDetails.auth_token
      }
    });
  }

  onClickClose() {
    this.modalService.close();
  }

  open(content: TemplateRef<any>) {
		this.activeModal.open(content, { backdrop: 'static', ariaLabelledBy: 'modal-basic-title', modalDialogClass: 'modal-dialog-centered', windowClass: 'connect-wallet-modal-wrapper'  });
	}

  onRightClick(event: MouseEvent): void {
    // console.log(event)
    event.preventDefault();
  }
  
}
