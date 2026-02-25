import { Routes } from "@angular/router";
import { MainLayoutComponent } from "../components/main-layout/main-layout.component";
import { HomeComponent } from "./home/home.component";
import { FaqsComponent } from "./faqs/faqs.component";
import { ContactUsComponent } from "./contact-us/contact-us.component";
import { ItemsListComponent } from "./items-list/items-list.component";
import { ItemDetailsComponent } from "./item-details/item-details.component";
import { PoliciesComponent } from "./policies/policies.component";
import { CheckoutComponent } from "./checkout/checkout.component";
import { AddAddressComponent } from "./add-address/add-address.component";
import { authGuard } from "../services/auth.guard";
import { MyOrdersComponent } from "./my-orders/my-orders.component";
import { QrPaymentComponent } from "./qr-payment/qr-payment.component";
import { CartComponent } from "./cart/cart.component";

export const VIEW_ROUTES: Routes = [
    
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: '',
        component: MainLayoutComponent,
        children: [
            {
                path: 'home',
                component: HomeComponent
            },
            {
                path: 'faqs',
                component: FaqsComponent
            },
            {
                path: 'contact-us',
                component: ContactUsComponent
            },
            {
                path: 'items',
                component: ItemsListComponent
            },
            {
                path: 'item-details/:id',
                component: ItemDetailsComponent
            },
            {
                path: 'cart',
                component: CartComponent
            },
            {
                path: 'checkout',
                canActivate: [authGuard],
                component: CheckoutComponent
            },
            {
                path: 'add-address',
                canActivate: [authGuard],
                component: AddAddressComponent
            },
            {
                path: 'qr-payment',
                canActivate: [authGuard],
                component: QrPaymentComponent
            },
            {
                path: 'my-account',
                canActivate: [authGuard],
                component: MyOrdersComponent
            },
            {
                path: 'privacy-policy',
                component: PoliciesComponent,
                data: { title: 'Privacy Policy', type: 'privacy' }
            },
            {
                path: 'cancellation-policy',
                component: PoliciesComponent,
                data: { title: 'Cancellation Policy', type: 'cancellation' }
            },
            {
                path: 'reimbursement-policy',
                component: PoliciesComponent,
                data: { title: 'Reimbursement Policy', type: 'reimbursement' }
            },
            {
                path: 'terms-and-conditions',
                component: PoliciesComponent,
                data: { title: 'Terms & Conditions', type: 'terms' }
            },
            {
                path: 'about',
                component: PoliciesComponent,
                data: { title: 'About', type: 'about' }
            }
        ]
    }
];