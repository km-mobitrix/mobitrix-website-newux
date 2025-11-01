import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component'
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { HttpClientModule, HttpClient, HTTP_INTERCEPTORS } from '@angular/common/http';
import { NavbarComponent } from './navbar/navbar.component';
import { IndexComponent } from './index/index.component';
import { InventoryManagementComponent } from './modules/inventory-management/inventory-management.component';
import { NewindexComponent } from './newindex/newindex.component';
import { PricingComponent } from './pricing/pricing.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { FooterComponent } from './footer/footer.component';
import { CareerComponent } from './career/career.component';
import { PartnerWithUsComponent } from './partner-with-us/partner-with-us.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { ProductsComponent } from './products/products.component';
import { ToastrModule } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { LoaderComponent } from './common/loader/loader.component';
import { LoaderInterceptor } from './common/loader-interceptor';
import { LoaderService } from './common/loader.service';
import { APIFactoryEndPoints } from './common/APIFactoryEndPoints';

@NgModule({
  declarations: [
    AppComponent,
    PrivacyPolicyComponent,
    NavbarComponent,
    IndexComponent,
    InventoryManagementComponent,
    NewindexComponent,
    PricingComponent,
    ContactUsComponent,
    FooterComponent,
    CareerComponent,
    PartnerWithUsComponent,
    AboutUsComponent,
    ProductsComponent,
    LoaderComponent
    
  ],
  imports: [
    BrowserAnimationsModule,
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,

    ToastrModule.forRoot({
      timeOut: 3000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
    }),
  ],
  providers: [APIFactoryEndPoints, LoaderService, 
    { provide: HTTP_INTERCEPTORS, useClass: LoaderInterceptor, multi: true },],
  bootstrap: [AppComponent]
})
export class AppModule { }
