import { Component } from '@angular/core';
import { BreadcrumbComponent } from '../../shared/breadcrumb/breadcrumb.component';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { WebService } from '../../services/web.service';
import { PaginationComponentComponent } from '../../shared/pagination-component/pagination-component.component';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [BreadcrumbComponent, RouterLink, PaginationComponentComponent],
  templateUrl: './items-list.component.html',
  styleUrl: './items-list.component.scss'
})
export class ItemsListComponent {

  categoryList: any[] = [];
  itemsList: any[] = [];
  page = 1;
  noOfpages = 0;
	params: any = {};
  selectedCategories: any = [];

  constructor( private service: WebService, private route: ActivatedRoute, private router: Router) {
    this.service.categories$.subscribe((res: any) => this.categoryList = res ? res : []);
    route.queryParams.subscribe((res: any) => {
      this.params = res;
      if (this.params['category']) {
        this.page = 1;
        const categoies = this.params['category'] ? this.params['category'].split(',') : [];
        this.selectedCategories = categoies.length > 0 ? categoies : []
        this.getItems();
      } else {
        this.getItems();
      }
    });
  }

  getItems(): void {
    this.service.PostWithStaticHeaders('getItemsByCategory', {cat_ids: this.selectedCategories, page: this.page, per_page: 9}).subscribe((res: any) => {
      if (res.code === 0) {
        this.itemsList = res.items;
        this.noOfpages = res.pages;        
      }
    });
  }

  categoryChange(event: any) {
    const value = event.target.value;
    let currentQueries = this.params['category'] ? this.params['category'].split(',') : [];
		currentQueries = this.containsAttrInUrl('category', value) ? currentQueries.filter((item: any) => item !== value) : [...currentQueries, value];
		this.router.navigate([], { queryParams: { category: currentQueries.join(',') }, queryParamsHandling: 'merge' });
  }

  containsAttrInUrl(type: string, value: string) {
	  const val = typeof value === 'string' ? value : JSON.stringify(value);
		const currentQueries = this.params[type] ? this.params[type].split(',') : [];
		return currentQueries && currentQueries.includes(val);
	}

  pageChange(val: number) {
    window.scrollTo(0,0);
    this.page = val;
    this.getItems();
  }

}
