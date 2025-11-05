import { Component } from '@angular/core';
import { RouterModule } from "@angular/router";
import { Topbar } from "../../layouts/topbar/topbar";

@Component({
  selector: 'app-website-layout',
  imports: [RouterModule, Topbar],
  templateUrl: './website-layout.html',
  styleUrl: './website-layout.scss',
})
export class WebsiteLayout {

}
