import { Component } from '@angular/core';
import { BreadcrumbComponent } from '../../shared/breadcrumb/breadcrumb.component';
import { WebService } from '../../services/web.service';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [BreadcrumbComponent],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent {

  cartDetails: any[] = [];
  userDetails: any;
  totalCost  = 0;
  checkoutObject: any = '';

  constructor( private service: WebService, private router: Router,
     private location: Location) {
    const temp = sessionStorage.getItem('Cart_List');
    if (temp) {
      this.cartDetails = JSON.parse(temp);
      this.cartDetails.forEach((ele: any) => this.totalCost += +ele.itemcost);
      const items: any[] = [];
      this.cartDetails.forEach((ele: any) => items.push({
        item_id: ele.id,
        quantity: 1,
        item_cost: +ele.itemcost
      }));
      this.checkoutObject = {
        total_cost: this.totalCost,
        items: items
      };
    } else {
      this.location.back();
    }
    this.service.userDetails$.subscribe((res: any) => this.userDetails = res);
  }

  onSubmitOrder(): void {
    // alert('Payment Gateway is not Integrated');
    // this.router.navigate(['/']);
    this.service.PostDynamicWithAlert('createOrder', this.checkoutObject).subscribe((res: any) => {
      if (res.code === 0) {
        const data = {
           amount: this.totalCost,
           order_id: res.order_id
        };
        this.service.PostDynamicWithAlert('createPayment', data).subscribe((response: any) => {
          if (response.code === 0) {
            sessionStorage.removeItem('Cart_Item');
            this.router.navigate(['/qr-payment'], {queryParams: {qrValue: response.shortURL}}); 
          }
        });
      }
    });
  }

}
