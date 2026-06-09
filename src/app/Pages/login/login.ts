import { Component } from '@angular/core';
import { LoginData } from "../../Components/login/login";

@Component({
  selector: 'app-login',
  imports: [ LoginData],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {}
