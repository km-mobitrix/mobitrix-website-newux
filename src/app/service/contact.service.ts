import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  constructor(private http: HttpClient) { }

  onCreateSetUp(url: string, obj: UntypedFormGroup): Observable<any> {
    return this.http.post<any>(url, obj.value);
  }
  onCareerSetUp(url: string, file: File, formGroup: UntypedFormGroup): Observable<any> {
    let formData = new FormData();
    formData.append('formData', new Blob([JSON.stringify(formGroup.value)], { type: 'application/json' }));
    formData.append('file', file);

    return this.http.post(
      url,
      formData,
      { responseType: 'json' })
  }
}
