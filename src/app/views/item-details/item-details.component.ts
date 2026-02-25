import { Component, ElementRef, ViewChild } from '@angular/core';
import { BreadcrumbComponent } from '../../shared/breadcrumb/breadcrumb.component';
import { ActivatedRoute, Router } from '@angular/router';
import { WebService } from '../../services/web.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { LoginRegisterComponent } from '../login-register/login-register.component';
import { ImageWatermark, Watermark } from 'watermark-js-plus';
import { CartService } from '../../services/cart.service';


@Component({
  selector: 'app-item-details',
  standalone: true,
  imports: [BreadcrumbComponent],
  templateUrl: './item-details.component.html',
  styleUrl: './item-details.component.scss'
})
export class ItemDetailsComponent {
  // @ViewChild('watermarkedCanvas') imageRef!: ElementRef<HTMLImageElement>;

  @ViewChild('watermarkedCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  private ctx!: CanvasRenderingContext2D


  itemId = 0;
  itemDetails: any = '';
  userDetails: any;
  watermarkedImageSrc: string | null = null;

  constructor(private route: ActivatedRoute, private service: WebService,
     private router: Router, private modalService: NgbModal, private cartService: CartService) {
    this.route.params.subscribe((res: any) => {
      this.itemId = +res.id;
      this.getData();
    });
    this.service.userDetails$.subscribe((res: any) => this.userDetails = res);
  }

  getData(): void {
    this.service.PostWithStaticHeaders('getItemDetailsById', { item_id: this.itemId}).subscribe((res: any) => {
      if (res.code === 0) {
        this.itemDetails = res.item;
        // this.watermarkImage()
      }
    });
  }

  watermarkImage() {
    // const imgDom = document.querySelector('.text-watermark-image');
//     const watermark = new ImageWatermark({
//   content: 'my text watermark',
//   width: this.imageRef.nativeElement.width,
//   height: this.imageRef.nativeElement.height,
//   dom: this.imageRef.nativeElement,
//   rotate: 0,
//   translatePlacement: 'bottom-end',
//   fontColor: '#066c10',
//   globalAlpha: 0.5,
//   fontSize: '30px'
// })

// console.log(watermark);

// watermark.create()

this.ctx = this.canvasRef.nativeElement.getContext('2d')!;
    const originalImage = new Image();
    originalImage.crossOrigin = "Anonymous"; // Handle potential CORS issues
    originalImage.src = this.itemDetails.imgpath; // Replace with your image path
    // originalImage.src = 'assets/images/collection/collection-eight.jpg';
    originalImage.onload = () => {
      this.drawWatermark(originalImage);
    }
  }

  drawWatermark(image: HTMLImageElement) {
    const canvas = this.canvasRef.nativeElement;
    canvas.width = image.width;
    canvas.height = image.height;

    // Draw the original image
    this.ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

    // Add text watermark
    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'; // Semi-transparent white
    this.ctx.font = 'bold 30px serif';
    const watermarkText = '© Eterdunath';
    const textX = canvas.width - 200; // Adjust position
    const textY = canvas.height - 50; // Adjust position
    this.ctx.fillText(watermarkText, textX, textY);
    
    // To add an image watermark, the process is similar: load another image
    // and use ctx.drawImage() again at the desired position.
  }

  onClickBuyNow(): void {
    this.cartService.addToCart(this.itemDetails);
    // localStorage.setItem('Cart_Item', JSON.stringify(this.itemDetails));
    // if (this.userDetails) {
    //   this.router.navigate(['/checkout']);
    // } else {
    //   const modalRef =  this.modalService.open(LoginRegisterComponent, 
    //     { 
    //       ariaLabelledBy: 'modal-basic-title', 
    //       modalDialogClass: 'modal-dialog-centered', 
    //       windowClass: 'connect-wallet-modal-wrapper' 
    //     });
    //   modalRef.componentInstance.redirectUrl = '/checkout';  
    // }
  }

}
