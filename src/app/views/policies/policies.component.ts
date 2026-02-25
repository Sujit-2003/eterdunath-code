import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { WebService } from '../../services/web.service';
import { BreadcrumbComponent } from '../../shared/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-policies',
  standalone: true,
  imports: [BreadcrumbComponent],
  templateUrl: './policies.component.html',
  styleUrl: './policies.component.scss'
})
export class PoliciesComponent {

  title: string = '';
  details: any  = '';
  masterData: any = '';
  type: string = '';

  constructor( private route: ActivatedRoute, private webService: WebService ) {
    this.route.data.subscribe((res: any) => {
      this.title = res.title;
      this.type = res.type;
    });
    this.webService.masterData$.subscribe((res: any) => {
      this.masterData = res;
      switch(this.type) {
        case 'privacy': this.details = this.masterData.privacy; break;
        case 'cancellation': this.details = this.masterData.cancellation; break;
        case 'reimbursement': this.details = this.masterData.reimbursment; break;
        case 'about': this.details = this.masterData.about; break;
        case 'terms': this.details = this.masterData.terms; break;
        default: this.details = ''; break;
      }
    });
  }

}
