import { Component } from '@angular/core';
import { BreadcrumbComponent } from '../../shared/breadcrumb/breadcrumb.component';
import { NgClass } from '@angular/common';
import { WebService } from '../../services/web.service';

@Component({
  selector: 'app-faqs',
  standalone: true,
  imports: [BreadcrumbComponent, NgClass],
  templateUrl: './faqs.component.html',
  styleUrl: './faqs.component.scss'
})
export class FaqsComponent {

  active = 0;

  faqsList: any[] = [];

  constructor( private service: WebService) {
    this.getData();
  }

  getData(): void {
    this.service.PostWithStaticHeaders('getFAQs', {hflag: 'S'}).subscribe((res: any) => {
      if (res.code === 0) {
        this.faqsList = res.faqs;
        this.active = this.faqsList[0].id;
      }
    });
  }


}
