import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
@Injectable({
    providedIn: "root",
  })
  export class APIFactoryEndPoints {
  
    readonly updateUserConsent: string = environment.webApiUrl;

    readonly getMobitrixAppUserConsentByDeviceId: string = environment.webApiUrl + "getMobitrixAppUserConsent";
    readonly saveMobitrixAppUserConsent: string = environment.webApiUrl + "saveMobitrixAppUserConsent";
    readonly applyjob: string = environment.adminServerUrl + "applyjob/insert";
    readonly requestForPartner: string = environment.adminServerUrl + "partner/request";
    readonly insertContactUsDetails: string = environment.adminServerUrl + "contactUs/insert";
  }