import { Component } from '@angular/core';
import { HeroBannerComponent } from './hero-banner/hero-banner.component';
import { LiveAuctionComponent } from './live-auction/live-auction.component';
import { TopArtworkComponent } from './top-artwork/top-artwork.component';
import { AmazingArtComponent } from './amazing-art/amazing-art.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroBannerComponent, LiveAuctionComponent, TopArtworkComponent, AmazingArtComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
