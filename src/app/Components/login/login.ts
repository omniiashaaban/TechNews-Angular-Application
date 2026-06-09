// login.ts
import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-loginData',
  imports: [RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginData {

  email: string = '';
  password: string = '';

  constructor(private router: Router) {}

  onLogin() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const found = users.find((u: any) => u.email === this.email && u.password === this.password);

    if (found) {
      localStorage.setItem('currentUser', JSON.stringify(found));
      this.router.navigate(['/home']);
    } else {
      alert('Invalid email or password');
    }
  }
}