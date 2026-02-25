import { Component } from '@angular/core';
import { BreadcrumbComponent } from '../../shared/breadcrumb/breadcrumb.component';
import { WebService } from '../../services/web.service';
import { NgClass, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { OrderDetailsComponent } from '../order-details/order-details.component';

@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [BreadcrumbComponent, NgClass, NgIf],
  templateUrl: './my-orders.component.html',
  styleUrl: './my-orders.component.scss'
})
export class MyOrdersComponent {

  userDetails:any;
  userOrders: any[] = [];
  userAddresses: any[] = [];
  selected = 'orders';

  constructor(private service: WebService, private modalService: NgbModal) {
    this.service.userDetails$.subscribe((res: any) => this.userDetails = res);
    this.getData();
  }

  getData(): void {
    this.service.PostWithDynamicHeaders('fetchOrdersByUser', {}).subscribe((res: any) => {
      if (res.code === 0) {
        this.userOrders = res.orders;
      }
    });
    // this.service.PostWithDynamicHeaders('getUserAddress', {userid: this.userDetails.id}).subscribe((res: any) => {
    //   if (res.code === 0) {
    //     this.userAddresses = res.response;
    //   }
    // });
  }

  onClickOrder(order: any): void {
    const modalRef = this.modalService.open(OrderDetailsComponent, { ariaLabelledBy: 'modal-basic-title', modalDialogClass: 'modal-dialog-centered', windowClass: 'place-bid-modal-wrapper' } );
    modalRef.componentInstance.orderDetails = order;
  } 

  checkStatus(id: string): void {
    this.service.PostDynamicWithAlert('checkPaymentStatus', {reference_id: id}).subscribe((res: any) => {
      if (res.code === 0 && res.transactionStatus !== 'Pending') {
        this.getData();
      }
    });
  }

}
