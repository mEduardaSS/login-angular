import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule], 
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  email = '';
  senha = '';
  erro = '';

  constructor(private router: Router) {}

  login() {
    if (this.email === 'admin@exemplo.com' && this.senha === '1234') {
      sessionStorage.setItem('usuario', this.email);
      this.router.navigate(['/perfil', this.email]);
    } else {
      this.erro = 'Credenciais inválidas';
    }
  }
}