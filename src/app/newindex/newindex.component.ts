import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ContactService } from '../service/contact.service';
import { APIFactoryEndPoints } from '../common/APIFactoryEndPoints';
import { ToastService } from '../service/toast.service';
import { Input } from '@angular/core';
import { HostListener } from '@angular/core';

@Component({
  selector: 'app-newindex',
  templateUrl: './newindex.component.html',
  styleUrls: ['./newindex.component.css']
})
export class NewindexComponent implements OnInit {
  createSetUpForm!: UntypedFormGroup ;
  industries: string[] = ["none", "Retail", "Distribution", "Manufacturing"];
  modules: string[] = ["Inventory", "Order Management", "Production", "B2B", "B2C", "POS",
    "Warehouse Management", "Store Management", "CRM", "Reports", "Shipping Management"];
  contentList = ['inventory', 'order', 'production', 'b2b'];
  types: string[] = ["none", "Bakery", "Other"];
  menuOpen: boolean = false;
  isReadmore: boolean = false;
  objectArray: { [key: string]: any }[] = [
    {  slNo: 1, questionname: 'How can i manage inventory?', answer: "You can manage inventory by tracking stock levels, setting reorder points, monitoring product movements, using barcodes for accurate scanning, generating reports, and analyzing trends to maintain optimal stock levels", isexpanded: false},
    {  slNo: 2, questionname: 'Which modules are included in this application', answer: "The application includes modules for Inventory Management, Sales, Purchase, Finance & Accounting, CRM, HRM, Reporting & Analytics, User Management, HR Management, Digiboard, . ", isexpanded: false},
    {  slNo: 3, questionname: 'How can i manage Payroll of an employee?', answer: "To manage payroll of an empolyee you have right to access HR module. Move to 'HR-Policy setup-Payroll setup' there you can set payroll according to your need ", isexpanded: false }
  ];
  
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
  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
  toggleReadMore(event: Event) {
    event.preventDefault(); // To prevent default anchor jump
    this.isReadmore = !this.isReadmore;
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
  isHiddenOnScroll = false;
  private lastScrollTop = 0;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    if (currentScroll > this.lastScrollTop) {
      // Scrolling down
      this.isHiddenOnScroll = true;
    } else {
      // Scrolling up
      this.isHiddenOnScroll = false;
    }

    this.lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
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

  // scrollToElement(element: HTMLElement) {
  //   element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  //   this.isReadonly = true;
  // }
  scrollToElement(element: HTMLElement) {
    const yOffset = -90; // Adjust based on your navbar's height
    const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
  
    window.scrollTo({ top: y, behavior: 'smooth' });
  
    this.isReadonly = true;
  }
  answer:boolean = false;
//   showAnswer(element:string){
//   if(this.answer){
//   this.answer =false;
//   return;
//   }
//   this.answer = true;
// }
scrollToTop(){
  console.log("called");
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
showAnswer(element:any){
  this.objectArray.forEach(e=>{
    if(element.slNo != e['slNo']){
      e['isexpanded']= false;
    }
  })
  if(element.isexpanded){
    element.isexpanded = false;
    return; 
  }
  element.isexpanded = true;
}
}
