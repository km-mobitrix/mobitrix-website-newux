import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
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


const routes: Routes = [
  {
    path: "old",
    component: IndexComponent
  },
  {
    path: "",
    component: NewindexComponent
  },
  {
    path: 'privacy-policy',
    component: PrivacyPolicyComponent
  },
  {
    path: 'inventory-management',
    component: InventoryManagementComponent
  },
  {
    path:'pricing',
    component: PricingComponent
  },
  {
    path:'contact-us',
    component: ContactUsComponent
  },
  {
    path:'footer',
    component: FooterComponent
  },
  {
    path:'career',
    component: CareerComponent
  },
  {
    path:'partner-with-us',
    component: PartnerWithUsComponent
  },
  {
    path:'about-us',
    component: AboutUsComponent
  },
  {
    path:'products',
    component: ProductsComponent
  }
]
@NgModule({
  imports: [RouterModule.forRoot(routes, {
    scrollPositionRestoration: 'enabled' 
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
