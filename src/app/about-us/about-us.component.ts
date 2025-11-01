import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.css']
})
export class AboutUsComponent implements OnInit {
  useCases = [
    {
      industry: 'Retail & E-commerce',
      description: ' Inventory management, order tracking, and customer engagement tools.'
    },
    {
      industry: 'Manufacturing',
      description: ' Production planning, quality control, and supply chain optimization.'
    },
    {
      industry: 'Logistics & Transportation',
      description: ' Real-time shipment tracking, fleet management, and route optimization.'
    }
  ];
  constructor() { }

  ngOnInit(): void {
  }

}
