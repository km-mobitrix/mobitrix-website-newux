import { ChangeDetectorRef } from '@angular/core';
import { ElementRef } from '@angular/core';
import { ViewChild } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { UntypedFormBuilder } from '@angular/forms';
import { Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { APIFactoryEndPoints } from '../common/APIFactoryEndPoints';
import { ContactService } from '../service/contact.service';
import { ToastService } from '../service/toast.service';

@Component({
  selector: 'app-career',
  templateUrl: './career.component.html',
  styleUrls: ['./career.component.css']
})
export class CareerComponent implements OnInit {
  private onSubmitClickSubscription: Subscription | undefined ;
  createSetUpForm!: UntypedFormGroup ;
  experience: number[] = [0,1,2,3];
  jobs = [
    {
      id: 1,
      role: 'Frontend Developer',
      location: 'Remote',
      department: 'Engineering',
      description: ['6 + years of experience in API Testing','Experience in API Automation with Postman', 'Experience with Robot Framework Automation','Strong Software Testing with Mind map' , 'Test Case design in Polarion or Jira - SynapseRT Test Management',
     'Experience with Scalability Testing tools like JMeter etc',
      'Should have knowledge of API Security & Performance Testing',
      'Good to have Microservice , GCP Knowledge',
      'CI-CD experience to integrate with Jenkins for daily Automation & regression',
      'Basic Android or Mobile Application Testing Experience',
      'Good experience working on Projects with Agile Methodologies'],
      Requirement:'API Testing, POSTMAN, Python',
      expanded: false
    },
    {
      id: 2,
      role: 'Backend Developer',
      location: 'Bhubaneswar',
      department: 'Engineering',
      description: ['6 + years of experience in API Testing','Experience in API Automation with Postman', 'Experience with Robot Framework Automation','Strong Software Testing with Mind map' , 'Test Case design in Polarion or Jira - SynapseRT Test Management',
      'Experience with Scalability Testing tools like JMeter etc',
       'Should have knowledge of API Security & Performance Testing',
       'Good to have Microservice , GCP Knowledge',
       'CI-CD experience to integrate with Jenkins for daily Automation & regression',
       'Basic Android or Mobile Application Testing Experience',
       'Good experience working on Projects with Agile Methodologies'],
       Requirement:'API Testing, POSTMAN, Python',
      expanded: false
    },
    {
      id: 3,
      role: 'Product Manager',
      location: 'Bhubaneswar',
      department: 'Product',
      description: ['6 + years of experience in API Testing','Experience in API Automation with Postman', 'Experience with Robot Framework Automation','Strong Software Testing with Mind map' , 'Test Case design in Polarion or Jira - SynapseRT Test Management',
      'Experience with Scalability Testing tools like JMeter etc',
       'Should have knowledge of API Security & Performance Testing',
       'Good to have Microservice , GCP Knowledge',
       'CI-CD experience to integrate with Jenkins for daily Automation & regression',
       'Basic Android or Mobile Application Testing Experience',
       'Good experience working on Projects with Agile Methodologies'],
       Requirement:'API Testing, POSTMAN, Python',
      expanded: false
    }
  ];
  apply: boolean = false;
  openingJob: string ='';
  openingJobDescription: string [] =[];
  openingJobLocation: string = '';
  openingJobRequirement: string = '';
  
  @ViewChild('fileInput') fileInput!: ElementRef;
  uploadedFile: File;
  uploadedFileName: string = "";

  constructor(
    private formBuilder: UntypedFormBuilder,
    private contactService: ContactService,
    private apiFactory: APIFactoryEndPoints,
    private toastService: ToastService,
    private cdr: ChangeDetectorRef
  ) { 
    this.uploadedFile = new File([], '');
  }

  ngOnInit(): void {
    this.onCreateSetUp();
  }
  onCreateSetUp() {
    this.createSetUpForm = this.formBuilder.group({
      name: ["", Validators.required],
      phone: ["", [Validators.required, Validators.pattern("[6-9]\\d{9}")]],
      email: [null, Validators.compose([Validators.pattern(/^(\d{10}|\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3}))$/),]),],
      experience: [Validators.required],
      position: [""],
      resumeFileName:[" ",Validators.required]
    });
  }

  onSubmitClick() {
    console.log(this.createSetUpForm);
    if (this.createSetUpForm.invalid) {
      this.toastService.showErrorToast("Invalid form");
      return;
    }
    this.onSubmitClickSubscription = this.contactService.onCareerSetUp(this.apiFactory.applyjob, this.uploadedFile, this.createSetUpForm)
      .subscribe((data) => {
        if (this.createSetUpForm.valid) {
          this.createSetUpForm.reset();
          this.fileInput.nativeElement.value = '';
          this.apply=!this.apply
          this.toastService.showSuccessToast("You have successfully applied for this job");
        }
      });
  }
  // onFileSelected(event: Event): void {
  //   const input = event.target as HTMLInputElement;
  //   if (input.files?.length) {
  //     const file = input.files[0];
  //     this.form.patchValue({ file }); // manually bind the file to the FormControl
  //   }
  // }

  getJobDetails(job: any){
    this.apply=!this.apply
    this.createSetUpForm.reset();
    this.cdr.detectChanges();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.openingJob = job.role;
    this.openingJobDescription = job.description;
    this.openingJobLocation = job.location;
    this.openingJobRequirement = job.Requirement;
    this.createSetUpForm.get('position')?.setValue(job.role);
  }

  viewalljobs(){
    this.apply=!this.apply
    this.createSetUpForm.reset();
    window.scrollTo({ top: 300, behavior: 'smooth' });
  }


  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.uploadedFile = input.files[0];
      let fileType = this.uploadedFile.type;
      let fileSizeInMb =this.uploadedFile.size /1048576;
      if(fileSizeInMb > 5 || fileType != 'application/pdf'){
        this.fileInput.nativeElement.value = '';
        this.toastService.showErrorToast("Please upload PDF files with a maximum size of 5MB.");
        return;
      }
      this.uploadedFileName = this.uploadedFile.name;
      this.createSetUpForm.get('resumeFileName')?.setValue( this.uploadedFile.name);

    }
  }





}
