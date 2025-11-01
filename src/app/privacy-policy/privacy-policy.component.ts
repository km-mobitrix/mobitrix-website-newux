import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment';
import { ApiService } from '../common/ApiService';
import { APIFactoryEndPoints } from '../common/APIFactoryEndPoints';
import { MobitrixAppUserConsent } from '../common/MobitrixAppUserConsent';
import { getUserAuth } from 'src/myfunc';

@Component({
  selector: 'app-privacy-policy',
  templateUrl: './privacy-policy.component.html',
  styleUrls: ['./privacy-policy.component.css']
})
export class PrivacyPolicyComponent implements OnInit {
  deviceId:any="0f610ed8c251ccaf"
  userConsent:boolean=false
   mobitrixAppUserConsent:MobitrixAppUserConsent | undefined;
  constructor(private apiService: ApiService,private apiUrl:APIFactoryEndPoints ) {

      
     }

  ngOnInit(): void {
   this.deviceId=localStorage.getItem("deviceId")
    console.log("Device Id :"+this.deviceId)
    if(this.deviceId==null )
      return;
    this.apiService.getUserConsentByDeviceId(this.apiUrl.getMobitrixAppUserConsentByDeviceId , this.deviceId).subscribe(res => {
      this.userConsent=res.userConsent;
      getUserAuth(this.userConsent);
    })
    console.log("Device Id Updated :"+this.deviceId)
    //localStorage.setItem("deviceId","");
  }
  userConsentClicked(event:any)
  {
    if(event.currentTarget.checked){
      if(this.deviceId==null ){
        this.userConsent=true;
        return;
      }
      this.mobitrixAppUserConsent=new MobitrixAppUserConsent();
      this.mobitrixAppUserConsent.deviceId=this.deviceId;
      this.mobitrixAppUserConsent.userConsent=true;
      console.log("Device Id On Clicked :"+this.mobitrixAppUserConsent.deviceId)
      this.apiService.saveUserConsentByDeviceId(this.apiUrl.saveMobitrixAppUserConsent , this.mobitrixAppUserConsent).subscribe(res => {
        this.userConsent=true;
        getUserAuth(this.userConsent);
        console.log("Device Id On Updated :"+this.userConsent)
      })
    }
    
  }
}
