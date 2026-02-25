import { NgClass } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { gsap } from 'gsap';

@Component({
  selector: 'app-star-line',
  standalone: true,
  imports: [NgClass],
  templateUrl: './star-line.component.html',
  styleUrl: './star-line.component.scss'
})
export class StarLineComponent implements AfterViewInit {
  @Input() starClass = '';
  @ViewChild('starLink') starLink: ElementRef | undefined;
  @ViewChild('animStar') animStar: ElementRef | undefined;

  ngAfterViewInit(): void {
     gsap.set(this.starLink?.nativeElement, { y: "100%" });
     gsap.set(this.animStar?.nativeElement, { y: "-12px", scale: "0.5" });

     // Create a timeline for the star-line animation with repeating behavior
     let ts = gsap.timeline({ repeat: -1, repeatDelay: 0.8 });
     // Animation sequence
     ts.to(this.starLink?.nativeElement , { opacity: 1 })
       .to(this.starLink?.nativeElement, { y: "0%", duration: 3 })
       .to(this.animStar?.nativeElement, { scale: "1", duration: 3 }, "<")
       .to(this.starLink?.nativeElement, { opacity: 0 })
       .to(this.starLink?.nativeElement, { y: "100%" })
       .to(this.animStar?.nativeElement, { scale: "0.5" }, "<");
  }
}

