import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-modern-home',
  templateUrl: './modern-home.component.html',
  styleUrls: ['./modern-home.component.css']
})
export class ModernHomeComponent implements OnInit {
  
  activeTab: string = 'all';
  
  modules = {
    all: [
      {
        title: 'Store Operations',
        features: ['Manage Store Staff', 'Store Reporting', 'Manage Store Feedback', 'Record Store Activities'],
        link: '/products#retail-store'
      },
      {
        title: 'GST Sales & Purchase',
        features: ['GST Compliant', 'Point of Sale System', 'Sale & Purchase Invoice Management', 'Promotions & Offers'],
        link: '/products#sale'
      },
      {
        title: 'Order Management',
        features: ['Multi Company & Location Orders', 'Multiple Inventory Types', 'Dispatch & Return Management', 'Track Vehicles'],
        link: '/products#orders'
      },
      {
        title: 'Inventory Management',
        features: ['Manage Stock Flows', 'Bill of Material', 'Stock Counting', 'Manage Waste'],
        link: '/products#inventory'
      },
      {
        title: 'Production',
        features: ['Production Scheduling', 'Manage Multiple Inventory Types', 'Optimise Production', 'Manage Production level losses'],
        link: '/products#production'
      },
      {
        title: 'Human Resource Management',
        features: ['Manage HR Policies', 'Employee data management', 'Payroll processing', 'Performance management'],
        link: '/products#hr'
      },
      {
        title: 'Process Management',
        features: ['Create, Schedule & Execute Policies', 'Manage Repositories', 'Training Management', 'Audit Policies & Processes'],
        link: '/products#admin'
      },
      {
        title: 'Accounts & Finance',
        features: ['Expense Management', 'Ledgers & Transactions', 'Statements & Reconciliations', 'Costing & Budgeting'],
        link: '/products#account'
      },
      {
        title: 'Resource Control',
        features: ['Manage Assets', 'Performance Management', 'Manage Documents & Compliance', 'Streamline Asset Maintenance'],
        link: '/products#resource-control'
      },
      {
        title: 'CRM',
        features: ['Promotions & Offers', 'Company level Wallet', 'Storefront Branding & Display', 'Feedback Management'],
        link: '/products#crm'
      },
      {
        title: 'D2C Web-Commerce',
        features: ['Own & Run Your D2C Business', 'Realtime Stock Management', 'Integrated Payments, Messaging', 'Seamless Shipping Management'],
        link: '/products'
      },
      {
        title: 'Reports and Analytics',
        features: ['Dashboards', 'Business intelligence and insights', 'Executive Reports', 'Summary & Transaction Level Reports'],
        link: '/products#report'
      }
    ],
    operations: [
      {
        title: 'Store Operations',
        features: ['Manage Store Staff', 'Store Reporting', 'Manage Store Feedback', 'Record Store Activities'],
        link: '/products#retail-store'
      },
      {
        title: 'Inventory Management',
        features: ['Manage Stock Flows', 'Bill of Material', 'Stock Counting', 'Manage Waste'],
        link: '/products#inventory'
      },
      {
        title: 'Order Management',
        features: ['Multi Company & Location Orders', 'Multiple Inventory Types', 'Dispatch & Return Management', 'Track Vehicles'],
        link: '/products#orders'
      },
      {
        title: 'Production',
        features: ['Production Scheduling', 'Manage Multiple Inventory Types', 'Optimise Production', 'Manage Production level losses'],
        link: '/products#production'
      }
    ],
    finance: [
      {
        title: 'GST Sales & Purchase',
        features: ['GST Compliant', 'Point of Sale System', 'Sale & Purchase Invoice Management', 'Promotions & Offers'],
        link: '/products#sale'
      },
      {
        title: 'Accounts & Finance',
        features: ['Expense Management', 'Ledgers & Transactions', 'Statements & Reconciliations', 'Costing & Budgeting'],
        link: '/products#account'
      },
      {
        title: 'Reports and Analytics',
        features: ['Dashboards', 'Business intelligence and insights', 'Executive Reports', 'Summary & Transaction Level Reports'],
        link: '/products#report'
      }
    ],
    management: [
      {
        title: 'Human Resource Management',
        features: ['Manage HR Policies', 'Employee data management', 'Payroll processing', 'Performance management'],
        link: '/products#hr'
      },
      {
        title: 'Resource Control',
        features: ['Manage Assets', 'Performance Management', 'Manage Documents & Compliance', 'Streamline Asset Maintenance'],
        link: '/products#resource-control'
      },
      {
        title: 'CRM',
        features: ['Promotions & Offers', 'Company level Wallet', 'Storefront Branding & Display', 'Feedback Management'],
        link: '/products#crm'
      },
      {
        title: 'Process Management',
        features: ['Create, Schedule & Execute Policies', 'Manage Repositories', 'Training Management', 'Audit Policies & Processes'],
        link: '/products#admin'
      }
    ]
  };

  constructor() { }

  ngOnInit(): void {
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  get currentModules() {
    return this.modules[this.activeTab as keyof typeof this.modules];
  }
}