import { Component } from '@angular/core';
import { First } from "../../Components/first/first";

@Component({
  selector: 'app-home',
  imports: [First],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
