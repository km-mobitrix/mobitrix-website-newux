import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { APIFactoryEndPoints } from "./APIFactoryEndPoints";
import { MobitrixAppUserConsent } from "./MobitrixAppUserConsent";
@Injectable({
    providedIn: "root",
  })
  export class ApiService
  {
    constructor(private httpClient: HttpClient, private apiURL: APIFactoryEndPoints) {}
     saveUserConsentByDeviceId(url: string, req: MobitrixAppUserConsent) {
        return this.httpClient.post<MobitrixAppUserConsent>(url, req);
      }
    getUserConsentByDeviceId(url: string, deviceId: string) {
        return this.httpClient.get<any>(url + "/" + deviceId);
    }
  }
