import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ContactService } from '../service/contact.service';
import { APIFactoryEndPoints } from '../common/APIFactoryEndPoints';
import { ToastService } from '../service/toast.service';

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css'],
})
export class IndexComponent implements OnInit {
  createSetUpForm!: UntypedFormGroup ;
  industries: string[] = ["none", "Retail", "Distribution", "Manufacturing"];
  modules: string[] = ["Inventory", "Order Management", "Production", "B2B", "B2C", "POS",
    "Warehouse Management", "Store Management", "CRM", "Reports", "Shipping Management"];
  contentList = ['inventory', 'order', 'production', 'b2b'];
  types: string[] = ["none", "Bakery", "Other"];

  //Subscription
  private onSubmitClickSubscription: Subscription | undefined ;

  constructor(
    private formBuilder: UntypedFormBuilder,
    private contactService: ContactService,
    private apiFactory: APIFactoryEndPoints,
    private toastService: ToastService,
  ) { }

  ngOnInit() {
    this.onCreateSetUp();
  }

  onCreateSetUp() {
    this.createSetUpForm = this.formBuilder.group({
      name: ["", Validators.required],
      phone: ["", [Validators.required, Validators.pattern("[6-9]\\d{9}")]],
      email: [null, Validators.compose([Validators.pattern(/^(\d{10}|\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3}))$/),]),],
      companyName: ["", Validators.required],
      industryName: ["", Validators.required],
      companyType: ["", Validators.required],
      moduleName: ["", Validators.required],
      message: ["", Validators.required],
    });
  }

  onSubmitClick() {
    console.log(this.createSetUpForm);
    if (this.createSetUpForm.invalid) {
      this.toastService.showErrorToast("Invalid form");
      return;
    }
    this.onSubmitClickSubscription = this.contactService.onCreateSetUp(this.apiFactory.insertContactUsDetails, this.createSetUpForm)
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
          this.toastService.showSuccessToast("Thank you for contact with us.");
        }
      });
  }
  onTypeClick(event: any) {
    this.scrollToElementById(event);
  }

  scrollToElementById(id: string) {
    const element = this.__getElementById(id);
    this.scrollToElement(element);
  }
  isReadonly: boolean = false;

  private __getElementById(id: string): HTMLElement {
    const element = document.getElementById(id)!;
    return element;
  }

  scrollToElement(element: HTMLElement) {
    element.scrollIntoView({ behavior: "smooth" });
    this.isReadonly = true;
  }
}
