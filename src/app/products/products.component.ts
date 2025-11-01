import { Component, OnInit } from '@angular/core';

interface FeatureDetail {
  title: string;
  description: string;
  expanded?: boolean;
}

interface Product {
  id: string;
  title: string;
  description: string;
  image: string;
  features: FeatureDetail[];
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
      title: 'Manage Retail Store',
      description: 'Our Retail Store Management module streamlines retail operations, enhancing efficiency and productivity. Key features include retail staff onboarding and deboarding, shift and attendance management, and record-keeping for store activities.',
      image: 'assets/images/giphy2.gif',
      features: [
        { title: 'Retail staff onboarding & Deboarding', description: 'Our Retail Store Management module streamlines retail operations, enhancing efficiency and productivity. Key features include retail staff onboarding and deboarding, shift and attendance management, and record-keeping for store activities. The module enables customized reporting by store staff and supervisors, facilitating informed decision-making. Additionally, it allows for centralized feedback management and prompt issue resolution. The solution also manages remittances from retail stores to the central office and maintains B2B customer relationships at the store level. By automating these processes, retailers can improve compliance, reduce costs, and focus on delivering exceptional customer experiences across their retail chain.', expanded: false },
        { title: 'Manage Shift & Attendance for retail chain', description: 'Our Retail Store Management module streamlines retail operations, enhancing efficiency and productivity. Key features include retail staff onboarding and deboarding, shift and attendance management, and record-keeping for store activities. The module enables customized reporting by store staff and supervisors, facilitating informed decision-making. Additionally, it allows for centralized feedback management and prompt issue resolution. The solution also manages remittances from retail stores to the central office and maintains B2B customer relationships at the store level. By automating these processes, retailers can improve compliance, reduce costs, and focus on delivering exceptional customer experiences across their retail chain.', expanded: false },
        { title: 'Record store activities such as cleaning & make-ups', description: 'Our Retail Store Management module streamlines retail operations, enhancing efficiency and productivity. Key features include retail staff onboarding and deboarding, shift and attendance management, and record-keeping for store activities. The module enables customized reporting by store staff and supervisors, facilitating informed decision-making. Additionally, it allows for centralized feedback management and prompt issue resolution. The solution also manages remittances from retail stores to the central office and maintains B2B customer relationships at the store level. By automating these processes, retailers can improve compliance, reduce costs, and focus on delivering exceptional customer experiences across their retail chain.', expanded: false },
        { title: 'Manage Retail store level approvals for attendance, leave, etc', description: 'Our Retail Store Management module streamlines retail operations, enhancing efficiency and productivity. Key features include retail staff onboarding and deboarding, shift and attendance management, and record-keeping for store activities. The module enables customized reporting by store staff and supervisors, facilitating informed decision-making. Additionally, it allows for centralized feedback management and prompt issue resolution. The solution also manages remittances from retail stores to the central office and maintains B2B customer relationships at the store level. By automating these processes, retailers can improve compliance, reduce costs, and focus on delivering exceptional customer experiences across their retail chain.', expanded: false },
        { title: 'Customised reporting by store staff & supervisors', description: 'Our Retail Store Management module streamlines retail operations, enhancing efficiency and productivity. Key features include retail staff onboarding and deboarding, shift and attendance management, and record-keeping for store activities. The module enables customized reporting by store staff and supervisors, facilitating informed decision-making. Additionally, it allows for centralized feedback management and prompt issue resolution. The solution also manages remittances from retail stores to the central office and maintains B2B customer relationships at the store level. By automating these processes, retailers can improve compliance, reduce costs, and focus on delivering exceptional customer experiences across their retail chain.', expanded: false },
        { title: 'Initiate feedback from Retail store and centrally address them', description: 'Our Retail Store Management module streamlines retail operations, enhancing efficiency and productivity. Key features include retail staff onboarding and deboarding, shift and attendance management, and record-keeping for store activities. The module enables customized reporting by store staff and supervisors, facilitating informed decision-making. Additionally, it allows for centralized feedback management and prompt issue resolution. The solution also manages remittances from retail stores to the central office and maintains B2B customer relationships at the store level. By automating these processes, retailers can improve compliance, reduce costs, and focus on delivering exceptional customer experiences across their retail chain.', expanded: false },
        { title: 'Manage remittances from retail stores to central office', description: 'Our Retail Store Management module streamlines retail operations, enhancing efficiency and productivity. Key features include retail staff onboarding and deboarding, shift and attendance management, and record-keeping for store activities. The module enables customized reporting by store staff and supervisors, facilitating informed decision-making. Additionally, it allows for centralized feedback management and prompt issue resolution. The solution also manages remittances from retail stores to the central office and maintains B2B customer relationships at the store level. By automating these processes, retailers can improve compliance, reduce costs, and focus on delivering exceptional customer experiences across their retail chain.', expanded: false },
        { title: 'Manage retail store level B2B customers', description: 'Our Retail Store Management module streamlines retail operations, enhancing efficiency and productivity. Key features include retail staff onboarding and deboarding, shift and attendance management, and record-keeping for store activities. The module enables customized reporting by store staff and supervisors, facilitating informed decision-making. Additionally, it allows for centralized feedback management and prompt issue resolution. The solution also manages remittances from retail stores to the central office and maintains B2B customer relationships at the store level. By automating these processes, retailers can improve compliance, reduce costs, and focus on delivering exceptional customer experiences across their retail chain.', expanded: false }
      ]
    },
    {
      id: 'sale',
      title: 'Sale',
      description: 'Our Sales Management module streamlines sales processes, driving business growth and customer satisfaction. Key features include customizable reservation management, a point of sale system for quick check-outs, and a single-point dashboard for managing diverse customer types.',
      image: 'assets/images/salesContent.jpg',
      features: [
        { title: 'Manage reservations based on your business requirements', description: 'Our Sales Management module streamlines sales processes, driving business growth and customer satisfaction. Key features include customizable reservation management, a point of sale system for quick check-outs, and a single-point dashboard for managing diverse customer types. The module also enables efficient management of quotations and proforma invoices, GST-compliant invoicing, and QR-based coupon redemption. Real-time reports provide actionable insights, supporting informed decision-making and optimizing sales strategies. By automating sales processes, businesses can enhance customer experiences, reduce errors, and increase revenue, ultimately driving business success and competitiveness in the market.', expanded: false },
        { title: 'Point of Sales system for quick check-outs', description: 'Our Sales Management module streamlines sales processes, driving business growth and customer satisfaction. Key features include customizable reservation management, a point of sale system for quick check-outs, and a single-point dashboard for managing diverse customer types. The module also enables efficient management of quotations and proforma invoices, GST-compliant invoicing, and QR-based coupon redemption. Real-time reports provide actionable insights, supporting informed decision-making and optimizing sales strategies. By automating sales processes, businesses can enhance customer experiences, reduce errors, and increase revenue, ultimately driving business success and competitiveness in the market.', expanded: false },
        { title: 'Single point dashboard for managing Walk-in, Pick-up & Other types of customers', description: 'The solution also manages remittances from retail stores to the central office and maintains B2B customer relationships at the store level. By automating these processes, retailers can improve compliance, reduce costs, and focus on delivering exceptional customer experiences across their retail chain.', expanded: false },
        { title: 'Manage Quotations & Proforma Invoices', description: 'Our Sales Management module streamlines sales processes, driving business growth and customer satisfaction. Key features include customizable reservation management, a point of sale system for quick check-outs, and a single-point dashboard for managing diverse customer types. The module also enables efficient management of quotations and proforma invoices, GST-compliant invoicing, and QR-based coupon redemption. Real-time reports provide actionable insights, supporting informed decision-making and optimizing sales strategies. By automating sales processes, businesses can enhance customer experiences, reduce errors, and increase revenue, ultimately driving business success and competitiveness in the market.', expanded: false },
        { title: 'GST invoicing & reports', description: 'Our Sales Management module streamlines sales processes, driving business growth and customer satisfaction. Key features include customizable reservation management, a point of sale system for quick check-outs, and a single-point dashboard for managing diverse customer types. The module also enables efficient management of quotations and proforma invoices, GST-compliant invoicing, and QR-based coupon redemption. Real-time reports provide actionable insights, supporting informed decision-making and optimizing sales strategies. By automating sales processes, businesses can enhance customer experiences, reduce errors, and increase revenue, ultimately driving business success and competitiveness in the market.', expanded: false },
        { title: 'QR based Coupon redemption system', description: 'Our Sales Management module streamlines sales processes, driving business growth and customer satisfaction. Key features include customizable reservation management, a point of sale system for quick check-outs, and a single-point dashboard for managing diverse customer types. The module also enables efficient management of quotations and proforma invoices, GST-compliant invoicing, and QR-based coupon redemption. Real-time reports provide actionable insights, supporting informed decision-making and optimizing sales strategies. By automating sales processes, businesses can enhance customer experiences, reduce errors, and increase revenue, ultimately driving business success and competitiveness in the market.', expanded: false },
        { title: 'Reports that support decision making', description: 'Our Sales Management module streamlines sales processes, driving business growth and customer satisfaction. Key features include customizable reservation management, a point of sale system for quick check-outs, and a single-point dashboard for managing diverse customer types. The module also enables efficient management of quotations and proforma invoices, GST-compliant invoicing, and QR-based coupon redemption. Real-time reports provide actionable insights, supporting informed decision-making and optimizing sales strategies. By automating sales processes, businesses can enhance customer experiences, reduce errors, and increase revenue, ultimately driving business success and competitiveness in the market.', expanded: false }
      ]
    },
    {
      id: 'purchase',
      title: 'Purchase',
      description: 'Our Purchase Management module simplifies procurement processes, ensuring compliance and efficiency. The module enables GST-compliant purchase invoicing, streamlined purchase order management, and robust reporting capabilities.',
      image: 'assets/images/business-report.jpg',
      features: [
        { title: 'GST purchase invoicing', description: 'The solution also manages remittances from retail stores to the central office and maintains B2B customer relationships at the store level. By automating these processes, retailers can improve compliance, reduce costs, and focus on delivering exceptional customer experiences across their retail chain.', expanded: false },
        { title: 'Manage Purchase orders', description: 'The solution also manages remittances from retail stores to the central office and maintains B2B customer relationships at the store level. By automating these processes, retailers can improve compliance, reduce costs, and focus on delivering exceptional customer experiences across their retail chain.', expanded: false },
        { title: 'GST reports', description: 'The solution also manages remittances from retail stores to the central office and maintains B2B customer relationships at the store level. By automating these processes, retailers can improve compliance, reduce costs, and focus on delivering exceptional customer experiences across their retail chain.', expanded: false },
        { title: 'Intelligent Purchase reports', description: 'The solution also manages remittances from retail stores to the central office and maintains B2B customer relationships at the store level. By automating these processes, retailers can improve compliance, reduce costs, and focus on delivering exceptional customer experiences across their retail chain.', expanded: false }
      ]
    }
    // Add remaining products similarly...
  ];

  constructor() { }

  ngOnInit(): void {
  }

  toggleFeature(product: Product, feature: FeatureDetail): void {
    // Close all other features in the same product
    product.features.forEach(f => {
      if (f !== feature) {
        f.expanded = false;
      }
    });
    // Toggle the clicked feature
    feature.expanded = !feature.expanded;
  }

  scrollToProduct(productId: string): void {
    const element = document.getElementById(productId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}