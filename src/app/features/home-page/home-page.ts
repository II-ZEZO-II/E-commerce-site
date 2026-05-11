import { Component, OnInit } from '@angular/core';
import { SliderSection } from './slider-section/slider-section';
import { CategoriesSection } from './categories-section/categories-section';
import { OffersSection } from './offers-section/offers-section';
import { ProductsSection } from './products-section/products-section';
import { ContactSection } from './contact-section/contact-section';
import { initFlowbite } from 'flowbite';

@Component({
  selector: 'app-home-page',
  imports: [SliderSection,CategoriesSection,OffersSection,ProductsSection,ContactSection],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage implements OnInit{
ngOnInit(): void {
  initFlowbite();
}
}
