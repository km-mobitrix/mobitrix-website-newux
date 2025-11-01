import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder } from '@angular/forms';
import { UntypedFormGroup } from '@angular/forms';
import { Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { APIFactoryEndPoints } from '../common/APIFactoryEndPoints';
import { ContactService } from '../service/contact.service';
import { ToastService } from '../service/toast.service';

@Component({
  selector: 'app-partner-with-us',
  templateUrl: './partner-with-us.component.html',
  styleUrls: ['./partner-with-us.component.css']
})
export class PartnerWithUsComponent implements OnInit {
  private onSubmitClickSubscription: Subscription | undefined ;
  createSetUpForm!: UntypedFormGroup ;
  industries: string[] = ["none", "Retail", "Distribution", "Manufacturing"];
  modules: string[] = ["All modules","Inventory", "Order Management", "Production", "B2B", "B2C", "POS",
    "Warehouse Management", "Store Management", "CRM", "Reports", "Shipping Management"];
  contentList = ['inventory', 'order', 'production', 'b2b'];
  types: string[] = ["none", "Bakery", "Other"];
  constructor( 
    private formBuilder: UntypedFormBuilder,
    private contactService: ContactService,
    private apiFactory: APIFactoryEndPoints,
    private toastService: ToastService,) 
    { }

  ngOnInit(): void {
    this.onCreateSetUp();
  }
  onCreateSetUp() {
    this.createSetUpForm = this.formBuilder.group({
      name: ["", Validators.required],
      phone: ["", [Validators.required, Validators.pattern("[6-9]\\d{9}")]],
      email: [null, Validators.compose([Validators.pattern(/^(\d{10}|\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3}))$/),]),],
      companyName: [""],
      industryName: [""],
      companyType: [""],
      moduleName: [""],
      message: ["", Validators.required]
    });
  }

  onSubmitClick() {
    console.log(this.createSetUpForm);
    if (this.createSetUpForm.invalid) {
      this.toastService.showErrorToast("Invalid form");
      return;
    }
    this.onSubmitClickSubscription = this.contactService.onCreateSetUp(this.apiFactory.requestForPartner, this.createSetUpForm)
      .subscribe((data) => {
        // if (this.createSetUpForm.valid) {
        //   this.onCreateSetUpClickSubscription = this.franchaiseService.sendMessageByMailChimpFromFranchaise(this.apiFactory.sendMessageByMailChimpFromFranchaise, this.createSetUpForm, this.uploadedFile)
        //     .subscribe((data) => {
        // this.toastService.showSuccessToast("Thank you for your intrest. We shall talk to you soon.");
        //       this.isDisabledSubmit = false;
        //       this.createSetUpForm.reset();
        //     });
        // }
        if (this.createSetUpForm.valid) {
          this.createSetUpForm.reset();
          this.toastService.showSuccessToast("Thank you for partner with us.");
        }
      });
  }
}
