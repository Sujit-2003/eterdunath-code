import { Component } from '@angular/core';
import { StarLineComponent } from '../../../shared/star-line/star-line.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero-banner',
  standalone: true,
  imports: [StarLineComponent, RouterLink],
  templateUrl: './hero-banner.component.html',
  styleUrl: './hero-banner.component.scss'
})
export class HeroBannerComponent {}

