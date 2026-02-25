import { Component, Input } from '@angular/core';
import { StarLineComponent } from '../star-line/star-line.component';

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [StarLineComponent],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.scss'
})
export class BreadcrumbComponent {

  @Input() title: string = '';

}
