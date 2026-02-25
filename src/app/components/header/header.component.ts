import { NgClass, NgIf } from '@angular/common';
import { Component, HostListener, inject, TemplateRef } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { LoginRegisterComponent } from '../../views/login-register/login-register.component';
import { WebService } from '../../services/web.service';
import { EncrDecrService } from '../../services/encr-decr-service.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [NgClass, RouterLink, RouterLinkActive, NgIf],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {


  scrolled = false;
  private modalService = inject(NgbModal);
  userDetails: any;
  mode = 'dark';
  cartLength = 0;

  constructor( private service: WebService, public decryptService: EncrDecrService,
     private router: Router, public cartServic: CartService ) {
    this.service.userDetails$.subscribe((res: any) => this.userDetails = res);
    this.mode = document.documentElement.classList.value;
    this.cartServic.cart$.subscribe((res: any[]) => this.cartLength = res.length)
  }

  openModal(): void {
    const modalRef = this.modalService.open(LoginRegisterComponent, { ariaLabelledBy: 'modal-basic-title', modalDialogClass: 'modal-dialog-centered', windowClass: 'connect-wallet-modal-wrapper' });
    modalRef.componentInstance.redirectUrl = '/'; 
  }

  onClickLogout() {
    this.service.clearUserDetails();
    this.router.navigate(['/']);
  }
 

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled = window.scrollY > 50;
  }


}
