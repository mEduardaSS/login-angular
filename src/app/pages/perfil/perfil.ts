import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  standalone: true,
  templateUrl: './perfil.html',
  styleUrls: ['./perfil.css']
})



export class Perfil implements OnInit {

  email: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const emailRota = this.route.snapshot.paramMap.get('email');
    const emailStorage = sessionStorage.getItem('usuario');

    if (emailRota && emailStorage && emailRota === emailStorage) {
      this.email = emailRota;
    } else {
      this.router.navigate(['/login']);
    }
  }

  logout() {
    sessionStorage.removeItem('usuario');
    this.router.navigate(['/login']);
  }
}