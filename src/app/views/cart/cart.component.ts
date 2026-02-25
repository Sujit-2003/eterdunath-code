import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { WebService } from '../../services/web.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgIf } from '@angular/common';
import { BreadcrumbComponent } from '../../shared/breadcrumb/breadcrumb.component';
import { Router, RouterLink } from '@angular/router';
import { LoginRegisterComponent } from '../login-register/login-register.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [NgIf, BreadcrumbComponent, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {

  cartList: any[] = [];
  userDetails: any;

  constructor( private cartService: CartService, private webService: WebService, private modalService: NgbModal, private router: Router ) {
    this.webService.userDetails$.subscribe((res: any) => this.userDetails = res);
    this.cartService.cart$.subscribe((res: any[]) => this.cartList = res);
  }

  onClickRemove(item: any) {
    this.cartService.removeFromCart(item);
  }

  onClickCheckout() {
    if (this.userDetails) {
      this.router.navigate(['/checkout']);
    } else {
      const modalRef =  this.modalService.open(LoginRegisterComponent, 
        { 
          ariaLabelledBy: 'modal-basic-title', 
          modalDialogClass: 'modal-dialog-centered', 
          windowClass: 'connect-wallet-modal-wrapper' 
        });
      modalRef.componentInstance.redirectUrl = '/checkout';  
    }
  }

}
