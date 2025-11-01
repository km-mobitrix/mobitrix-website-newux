import { Component, OnInit } from '@angular/core';
import { Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';
import { FormBuilder } from '@angular/forms';
import { Subscription } from 'rxjs';
import { APIFactoryEndPoints } from '../common/APIFactoryEndPoints';
import { ContactService } from '../service/contact.service';
import { ToastService } from '../service/toast.service';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.css']
})
export class ContactUsComponent implements OnInit {
  private onSubmitClickSubscription: Subscription | undefined ;
  createSetUpForm!: FormGroup ;
  constructor(
    private formBuilder: FormBuilder,
    private contactService: ContactService,
    private apiFactory: APIFactoryEndPoints,
    private toastService: ToastService,
  ) { }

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
        if (this.createSetUpForm.valid) {
          this.createSetUpForm.reset();
          this.toastService.showSuccessToast("Thank you for contact with us.");
        }
      });
  }
}
