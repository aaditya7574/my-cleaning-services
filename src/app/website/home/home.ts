import { Component } from '@angular/core';
import { Hero } from "../hero/hero";
import { CleaningServicesBanner } from "../cleaning-services-banner/cleaning-services-banner";
import { CleaningServiceCounts } from "../cleaning-service-counts/cleaning-service-counts";
import { Bottombar } from "../../layouts/bottombar/bottombar";
import { ContactUs } from "../contact-us/contact-us";

@Component({
  selector: 'app-home',
  imports: [Hero, CleaningServicesBanner, CleaningServiceCounts, Bottombar, ContactUs],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

}
