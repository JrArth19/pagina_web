import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SessionService } from '../../services/session.service';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.css',
  imports: [MatToolbarModule]
})
export class Header {

  userName = '';
  loginDate: Date | null = null;
  menuOpen = false;

  constructor(
    private session: SessionService,
    private router: Router
  ) {
    this.session.userName$.subscribe(name => this.userName = name);
    this.session.loginDate$.subscribe(date => this.loginDate = date);
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  logout() {
    this.session.clearSession();
    this.menuOpen = false;
    this.router.navigate(['/login']);
  }

  get formattedDate(): string {
    if (!this.loginDate) return '';
    return this.loginDate.toLocaleDateString('es-PE', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  getFirstLetter(): string {
    return this.userName ? this.userName.charAt(0).toUpperCase() : '';
  }
}
