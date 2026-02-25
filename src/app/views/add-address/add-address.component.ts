import { Component } from '@angular/core';
import { BreadcrumbComponent } from '../../shared/breadcrumb/breadcrumb.component';
import { FormGroup, ReactiveFormsModule, UntypedFormBuilder, Validators } from '@angular/forms';
import { WebService } from '../../services/web.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-add-address',
  standalone: true,
  imports: [BreadcrumbComponent, ReactiveFormsModule],
  templateUrl: './add-address.component.html',
  styleUrl: './add-address.component.scss'
})
export class AddAddressComponent {

  userDetails: any;
  addressForm: FormGroup  = new FormGroup({});

  constructor( private service: WebService, public location: Location, private fb: UntypedFormBuilder) {
    this.service.userDetails$.subscribe((res: any) => this.userDetails = res);
    this.setForm();
  }

  setForm(): void {
    this.addressForm = this.fb.group({
      address1: ['', Validators.required],
      address2: [''],
      city: ['', Validators.required],
      state: ['', Validators.required],
      country: ['', Validators.required],
      pinCode: ['', Validators.required]
    });
  }

  onSubmitForm(): void {
    const formValue = this.addressForm.value;
    const data = {
      address1: formValue.address1,
      address2: formValue.address2,
      ucity: formValue.city,
      ustate: formValue.state,
      userid: this.userDetails.id,
      ucountry: formValue.country,
      pincode: formValue.pinCode,
      id: 0
    };
    // this.service.PostDynamicWithAlert('addUserAddress', data).subscribe((res: any) => {
    //   if (res.code === 0) {
    //     this.location.back();
    //   }
    // });
  }

}
