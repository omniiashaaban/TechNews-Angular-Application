import { Component } from '@angular/core';
import { AboutComponant } from "../../Components/about/about";

@Component({
  selector: 'app-about',
  imports: [AboutComponant],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {}
