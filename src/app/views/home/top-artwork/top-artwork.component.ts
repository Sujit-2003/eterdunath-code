import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { StarLineComponent } from '../../../shared/star-line/star-line.component';
import { SwiperOptions } from 'swiper/types';
import { SwiperDirective } from '../../../components/swiper-directive.component';
import { WebService } from '../../../services/web.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-top-artwork',
  standalone: true,
  imports: [StarLineComponent, SwiperDirective, RouterLink],
  templateUrl: './top-artwork.component.html',
  styleUrl: './top-artwork.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class TopArtworkComponent {

  config: SwiperOptions = {
    slidesPerView: 3,
    spaceBetween: 25,
    loop: true,
    grabCursor: true,
    speed: 1000,
    autoplay: {
      pauseOnMouseEnter: true, // added
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: ".top-artwork-next-button",
      prevEl: ".top-artwork-prev-button",
    },
    breakpoints: {
      0: {
        slidesPerView: 1.2,
        spaceBetween: 5,
      },
      350: {
        slidesPerView: 1.4,
        spaceBetween: 5,
      },
      576: {
        slidesPerView: 2.2,
        spaceBetween: 5,
      },
      768: {
        slidesPerView: 2.7,
        spaceBetween: 15,
      },
      992: {
        slidesPerView: 3,
        spaceBetween: 25,
      },
      1200: {
        spaceBetween: 10,
      },
      1600: {
        spaceBetween: 25,
      },
    }
  };
  categoriesList: any[] = [];

  constructor( private webService: WebService) {
    this.webService.categories$.subscribe((res: any) => this.categoriesList = res? res : []);
  }

}
