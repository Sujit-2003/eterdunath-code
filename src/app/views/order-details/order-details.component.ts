import { Component, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-order-details',
  standalone: true,
  imports: [],
  templateUrl: './order-details.component.html',
  styleUrl: './order-details.component.scss'
})
export class OrderDetailsComponent {
  @Input() orderDetails: any;
  constructor( public modalService: NgbActiveModal) {}

  onRightClick(event: MouseEvent): void {
    // console.log(event)
    event.preventDefault();
  }

}
