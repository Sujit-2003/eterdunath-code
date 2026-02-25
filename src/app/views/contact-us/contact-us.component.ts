import { Component } from '@angular/core';
import { BreadcrumbComponent } from '../../shared/breadcrumb/breadcrumb.component';
import { WebService } from '../../services/web.service';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [BreadcrumbComponent],
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.scss'
})
export class ContactUsComponent {
  masterData: any = '';
  constructor( private service: WebService) {
    this.service.masterData$.subscribe((res: any) => this.masterData = res);
  }

}
