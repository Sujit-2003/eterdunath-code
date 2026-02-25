import { Component } from '@angular/core';
import { SwiperDirective } from '../../../components/swiper-directive.component';
import { SwiperOptions } from 'swiper/types';
import { RouterLink } from '@angular/router';
import { WebService } from '../../../services/web.service';

@Component({
  selector: 'app-live-auction',
  standalone: true,
  imports: [SwiperDirective, RouterLink],
  templateUrl: './live-auction.component.html',
  styleUrl: './live-auction.component.scss'
})
export class LiveAuctionComponent {

  config: SwiperOptions = {
  slidesPerView: 3,
  spaceBetween: 62,
  loop: true,
  grabCursor: true,
  speed: 2000,
  autoplay: {
    pauseOnMouseEnter: true, // added
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".live-auction-next-button",
    prevEl: ".live-auction-prev-button",
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
      spaceBetween: 15,
    },
    576: {
      slidesPerView: 1.5,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 25,
    },
    992: {
      slidesPerView: 2.5,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 2.5,
      spaceBetween: 30,
    },
    1200: {
      slidesPerView: 3,
      spaceBetween: 40,
    },
    1800: {
      slidesPerView: 3,
      spaceBetween: 62,
    },
  },
  };

  itemsList: any[] = [];

  constructor( private service: WebService) {
    this.getData();
  }

  getData(): void {
    this.service.PostWithStaticHeaders('getTopItems', {}).subscribe((res: any) => {
      if (res.code === 0) {
        this.itemsList = res.items;
      }
    });
  }

}
