import { Component } from '@angular/core';
import { RegisterData } from "../../Components/register/register";

@Component({
  selector: 'app-register',
  imports: [RegisterData],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {}
