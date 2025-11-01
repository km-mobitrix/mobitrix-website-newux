import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  products = [
    {
      id: 'retail-store',
      title: 'Manage Retail Store',
      description: 'Our Retail Store Management module streamlines retail operations, enhancing efficiency and productivity. Key features include retail staff onboarding and deboarding, shift and attendance management, and record-keeping for store activities.',
      image: 'assets/images/giphy2.gif',
      features: [
        'Retail staff onboarding & Deboarding',
        'Manage Shift & Attendance for retail chain',
        'Record store activities such as cleaning & make-ups',
        'Manage Retail store level approvals for attendance, leave, etc',
        'Customised reporting by store staff & supervisors',
        'Initiate feedback from Retail store and centrally address them',
        'Manage remittances from retail stores to central office',
        'Manage retail store level B2B customers'
      ]
    },
    {
      id: 'sale',
      title: 'Sale',
      description: 'Our Sales Management module streamlines sales processes, driving business growth and customer satisfaction. Key features include customizable reservation management, a point of sale system for quick check-outs, and a single-point dashboard for managing diverse customer types.',
      image: 'assets/images/salesContent.jpg',
      features: [
        'Manage reservations based on your business requirements',
        'Point of Sales system for quick check-outs',
        'Single point dashboard for managing Walk-in, Pick-up & Other types of customers',
        'Manage Quotations & Proforma Invoices',
        'GST invoicing & reports',
        'QR based Coupon redemption system',
        'Reports that support decision making'
      ]
    },
    {
      id: 'purchase',
      title: 'Purchase',
      description: 'Our Purchase Management module simplifies procurement processes, ensuring compliance and efficiency. The module enables GST-compliant purchase invoicing, streamlined purchase order management, and robust reporting capabilities.',
      image: 'assets/images/business-report.jpg',
      features: [
        'GST purchase invoicing',
        'Manage Purchase orders',
        'GST reports',
        'Intelligent Purchase reports'
      ]
    },
    {
      id: 'orders',
      title: 'Orders',
      description: 'Our Order Management module streamlines the entire order cycle, enabling efficient management of orders across parent and child locations. The module allows for separate order management for different inventory types, location-level credit management, and flexible order processing options.',
      image: 'assets/images/Order-Management-System.png',
      features: [
        'Manage complete order cycle between parent and child locations',
        'Separately manage orders for various inventory types',
        'Location level Credit management system',
        'Manual & auto order processing system for best time management',
        'Manage returns by locations',
        'Manage dispatches and track orders real time',
        'Record all deliveries and track them',
        'Special Make-To-Order system for customisable products',
        'Keep track of all reusables such as crates, palettes, etc'
      ]
    },
    {
      id: 'inventory',
      title: 'Inventory',
      description: 'Our Inventory Management module empowers businesses to take full control of their stock, enabling informed decision-making and optimized operations. The module tracks waste records, facilitates periodic inventory counting, and manages inventory flow between departments and warehouses.',
      image: 'assets/images/Inventory1.png',
      features: [
        'Take full control of your inventory',
        'Manage waste records for better decision making',
        'Periodic counting of inventory and reset quantity',
        'Manage inventory flow between departments and the warehouse',
        'Bill of Material for efficient recipe management',
        'Manage batch production quantity from BoM and directly indent materials',
        'Manage transfer of stock between locations',
        'Manage Stock-ins and stock-outs from warehouse',
        'Locate product, storage and manage occupancy',
        'Track history of product movement'
      ]
    },
    {
      id: 'production',
      title: 'Production',
      description: 'Our Production Management module streamlines manufacturing operations, enabling businesses to efficiently manage production of semi-finished goods, finished goods, and Make-To-Order products.',
      image: 'assets/images/production.avif',
      features: [
        'Manage production of semi-finished goods, finished goods and Make-To-Order products',
        'Record and keep track of production level loss',
        'Schedule production for efficient machine and manpower utilisation',
        'Track Make-To-Order production for efficient quality management',
        'Record all production & other processes for standardised practice',
        'Schedule any process and execute them for greater accuracy'
      ]
    },
    {
      id: 'account',
      title: 'Account',
      description: 'Our Account & Finance Management module provides a comprehensive solution for managing financial operations. The module enables efficient management of accounting ledgers, expense tracking, and receivables management.',
      image: 'assets/images/accountimage.jpg',
      features: [
        'Manage accounting ledgers',
        'Expense management',
        'Receivables management',
        'Manage refunds for transactions made through various points',
        'Costing & Budgeting',
        'Multiple company & location level accounting statements',
        'Keep track of all digital receipts'
      ]
    },
    {
      id: 'resource-control',
      title: 'Resource Control',
      description: 'Our Resource Control Management module enables businesses to optimize asset utilization and streamline maintenance operations.',
      image: 'assets/images/resourcecontrol.webp',
      features: [
        'View Assets and track asset performance',
        'Manage warranty at single point to reduce lapses',
        'Performance calendar for all assets for preventive break-downs',
        'Create maintenance issues and resolve them in time',
        'Keep records of all agreements, licenses, permits, contracts, insurance for timely renewals',
        'Manage customised facility level reports for periodic logs',
        'Manage inhouse bookings and stationery by employees'
      ]
    },
    {
      id: 'security',
      title: 'Security',
      description: 'Our Security Management module provides a robust solution for managing access control and security protocols.',
      image: 'assets/images/securityimage.webp',
      features: [
        'Manage security gates for your company',
        'Visitor management',
        'Manage appointments at security gate',
        'Material In & Out at security gates',
        'Vendor staff entry & exit management at gates'
      ]
    },
    {
      id: 'crm',
      title: 'CRM',
      description: 'Our CRM Management module empowers businesses to build strong customer relationships and drive sales growth.',
      image: 'assets/images/CRMimage.jpg',
      features: [
        'Manage offers & schemes to drive sales at multiple points',
        'Centrally manage all feedback for effective and timely resolution',
        'Manage lead, conversion and sales pipeline effectively',
        'Create and manage surveys, polls, assessments for customers, employees, suppliers',
        'Create own wallet for omnichannel customers',
        'Gather website visitor info and turn them into customers',
        'Customer retention by creating promotions'
      ]
    },
    {
      id: 'hr',
      title: 'HR',
      description: 'Our HR Management module streamlines HR operations, enabling businesses to efficiently manage employee lifecycle processes.',
      image: 'assets/images/HR-career.avif',
      features: [
        'Comprehensively manage your company HR policies',
        'Employee onboarding and deboarding',
        'Manage attendance',
        'Manage Leave',
        'Manage expenses, loans, etc',
        'Payroll management',
        'Messaging & communication with employees',
        '360° appraisal system',
        'Manage complete recruitment process'
      ]
    },
    {
      id: 'report',
      title: 'Report',
      description: 'Our Report Management module provides a centralized platform for data analysis and decision-making.',
      image: 'assets/images/business-report.jpg',
      features: [
        'Leaderboard for company level single point snapshot',
        'Dashboards for quick transaction monitoring',
        'Executive reports for decision makers',
        'Summary reports for tracking trends',
        'Detailed reports for transaction level monitoring',
        'Reconciliation reports for monitoring cyclical transactions',
        'Activity log report to track time and user data',
        'Analytics & Pivots'
      ]
    },
    {
      id: 'admin',
      title: 'Admin',
      description: 'Our Administration Management module provides a robust framework for managing system settings and access controls.',
      image: 'assets/images/HR-career.avif',
      features: [
        'Manage users, user groups, user access control',
        'Set-up business information such as GST, bank, payment gateway, etc',
        'Administer transaction level set-up as required for the business',
        'Manage integration for communication such Whatsapp, AWS, Email, Firebase, etc.'
      ]
    },
    {
      id: 'more',
      title: 'More',
      description: 'Our Digital Communication module enhances engagement and streamlines interactions across the organization.',
      image: 'assets/images/HR-career.avif',
      features: [
        'Digiboard for displaying content at retail stores, production floors, etc',
        'Message centre for managing communication with locations, customers, suppliers',
        'Utility tools'
      ]
    }
  ];

  constructor() { }

  ngOnInit(): void {
  }

  scrollToProduct(productId: string): void {
    const element = document.getElementById(productId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}