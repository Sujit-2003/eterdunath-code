import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { ToasterService } from "./toaster.service";

@Injectable({
  providedIn: 'root'
})

export class CartService {

    cartSubject: BehaviorSubject<any[]>;
    cart$: Observable<any[]>

    constructor( private toasterService: ToasterService) {
        this.cartSubject = new BehaviorSubject<any[]>([]);
        this.cart$ = this.cartSubject.asObservable();
        this.getCartDetails()
    }

    getCartDetails() {
        const temp: any = sessionStorage.getItem('Cart_List');
        this.cartSubject.next(temp ? JSON.parse(temp) : []);  
    }

    addToCart(item: any) {
        const list: any[] = this.cartSubject.value;
        const itemPresent = list.find((ele: any) => ele.id === item.id);
        if (itemPresent) {
            this.toasterService.showInfo('Item Already Present')
        } else {
            list.push(item);
            sessionStorage.setItem('Cart_List', JSON.stringify(list));
            this.cartSubject.next(list);
            this.toasterService.showSuccess('Item Added to Cart');
        }
    }

    removeFromCart(item: any) {
        let list: any[] = this.cartSubject.value;
        list = list.filter((ele: any) => ele.id !== item.id);
        sessionStorage.setItem('Cart_List', JSON.stringify(list));
        this.cartSubject.next(list);
        this.toasterService.showInfo('Item Removed From Cart');
    }

    clearCart() {
        const list: any[] = [];
        sessionStorage.setItem('Cart_List', JSON.stringify(list));
        this.cartSubject.next(list);
        // this.toasterService.showError('Cart Cleared');
    }
}