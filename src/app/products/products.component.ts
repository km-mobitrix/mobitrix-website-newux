import { Component, OnInit } from '@angular/core';

interface Product {
  id: string;
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  products: Product[] = [
    {
      id: 'retail-store',
      title: 'Retail Store Management',
      description: 'Our Retail Store Management module streamlines retail operations, enhancing efficiency and productivity. Key features include retail staff onboarding and deboarding, shift and attendance management, and record-keeping for store activities.',
      icon: 'fa-store'
    },
    {
      id: 'sales',
      title: 'Sales Management',
      description: 'Our Sales Management module streamlines sales processes, driving business growth and customer satisfaction. Features include customizable reservation management, point of sale system for quick check-outs, and a single-point dashboard for managing diverse customer types.',
      icon: 'fa-money'
    },
    {
      id: 'purchase',
      title: 'Purchase Management',
      description: 'Our Purchase Management module simplifies procurement processes, ensuring compliance and efficiency. The module enables GST-compliant purchase invoicing, streamlined purchase order management, and robust reporting capabilities.',
      icon: 'fa-shopping-cart'
    },
    {
      id: 'order',
      title: 'Order Management',
      description: 'Our Order Management module streamlines the entire order cycle, enabling efficient management of orders across parent and child locations. The module allows for separate order management for different inventory types.',
      icon: 'fa-file-text-o'
    },
    {
      id: 'inventory',
      title: 'Inventory Management',
      description: 'Our Inventory Management module empowers businesses to take full control of their stock, enabling informed decision-making and optimized operations. Track waste records, facilitate periodic inventory counting, and manage inventory flow.',
      icon: 'fa-cubes'
    },
    {
      id: 'production',
      title: 'Production Management',
      description: 'Our Production Management module streamlines manufacturing operations, enabling businesses to efficiently manage production of semi-finished goods, finished goods, and Make-To-Order products.',
      icon: 'fa-industry'
    },
    {
      id: 'account',
      title: 'Account & Finance',
      description: 'Our Account & Finance Management module provides a comprehensive solution for managing financial operations. Enable efficient management of accounting ledgers, expense tracking, and receivables management.',
      icon: 'fa-calculator'
    },
    {
      id: 'resource',
      title: 'Resource Control',
      description: 'Our Resource Control Management module enables businesses to optimize asset utilization and streamline maintenance operations. Provides centralized view of assets, tracking performance and warranty details.',
      icon: 'fa-cog'
    },
    {
      id: 'security',
      title: 'Security Management',
      description: 'Our Security Management module provides a robust solution for managing access control and security protocols. Enable efficient management of security gates, visitor registration, and appointment scheduling.',
      icon: 'fa-shield'
    },
    {
      id: 'crm',
      title: 'CRM Management',
      description: 'Our CRM Management module empowers businesses to build strong customer relationships and drive sales growth. Manage offers and schemes across multiple channels, centralized feedback management.',
      icon: 'fa-users'
    },
    {
      id: 'hr',
      title: 'HR Management',
      description: 'Our HR Management module streamlines HR operations, enabling businesses to efficiently manage employee lifecycle processes. Comprehensively handle HR policies including payroll, attendance, leave, shift management.',
      icon: 'fa-user-circle'
    },
    {
      id: 'reports',
      title: 'Report & Analytics',
      description: 'Our Report Management module provides a centralized platform for data analysis and decision-making. Features company-wide leaderboard for snapshot view, customizable dashboards for real-time monitoring.',
      icon: 'fa-bar-chart'
    },
    {
      id: 'admin',
      title: 'Administration',
      description: 'Our Administration Management module provides a robust framework for managing system settings and access controls. Enable administrators to manage users, user groups, and access rights.',
      icon: 'fa-cogs'
    },
    {
      id: 'communication',
      title: 'Digital Communication',
      description: 'Our Digital Communication module enhances engagement and streamlines interactions across the organization. Digiboard feature enables businesses to display dynamic content at various locations.',
      icon: 'fa-comments'
    }
  ];

  constructor() { }

  ngOnInit(): void {
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}