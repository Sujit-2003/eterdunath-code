import { NgClass, NgIf } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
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
  userDetails: any;
  mode = 'dark';
  cartLength = 0;

  constructor(
    private service: WebService,
    public decryptService: EncrDecrService,
    private router: Router,
    public cartServic: CartService
  ) {
    this.service.userDetails$.subscribe((res: any) => this.userDetails = res);
    this.mode = document.documentElement.classList.value;
    this.cartServic.cart$.subscribe((res: any[]) => this.cartLength = res.length);
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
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
