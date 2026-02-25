import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-pagination-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pagination-component.component.html',
  styleUrl: './pagination-component.component.scss'
})
export class PaginationComponentComponent {

  @Input() listLength = 0;
  @Input() page = 0;
  @Input() noOfpages = 0;
  @Output() pageChangeEvent: EventEmitter<any> = new EventEmitter<any>();

  pageChange(page: number) {
    this.pageChangeEvent?.emit(page);
  }
}
