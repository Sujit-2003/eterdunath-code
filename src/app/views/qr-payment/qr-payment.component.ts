import { Component, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { QRCodeModule , QRCodeComponent  } from 'angularx-qrcode';
import { BreadcrumbComponent } from '../../shared/breadcrumb/breadcrumb.component';
import { interval, map, Subscription, takeWhile } from 'rxjs';

@Component({
  selector: 'app-qr-payment',
  standalone: true,
  imports: [QRCodeModule, BreadcrumbComponent ],
  templateUrl: './qr-payment.component.html',
  styleUrl: './qr-payment.component.scss'
})
export class QrPaymentComponent implements OnDestroy {

  qrValue: any = null;
  private countdownSubscription: Subscription | undefined;
  timeLeft: number = 60;
  displayTime: string = this.formatTime(60);
  isTimerRunning: boolean = false;

  constructor( private route: ActivatedRoute, private router: Router ) {
    this.route.queryParams.subscribe((res: any) => {
      if (res.qrValue) {
        this.qrValue = res.qrValue;
        this.startTimer();
      }
    });
  }
  ngOnDestroy(): void {
    if (this.countdownSubscription) {
      this.countdownSubscription.unsubscribe();
    }
  }


  startTimer() {
    if (this.isTimerRunning) return;

    this.isTimerRunning = true;
    this.countdownSubscription = interval(1000)
      .pipe(
        // Ensure the timer stops when timeLeft is 0
        takeWhile(() => this.timeLeft > 0),
        map(() => {
          this.timeLeft--;
          this.displayTime = this.formatTime(this.timeLeft);
        })
      )
      .subscribe({
        complete: () => {
          this.isTimerRunning = false;
          this.router.navigate(['/my-account']);
          // Add logic here for when the timer finishes
          // console.log("Timer finished!");
        }
      });
  }

  // Helper function to format seconds into MM:SS
  private formatTime(seconds: number): string {
    // const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${this.padNumber(remainingSeconds)}`;
  }

  private padNumber(num: number): string {
    return num.toString().padStart(2, '0');
  }

}
