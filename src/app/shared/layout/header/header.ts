import { Component } from '@angular/core';
import { MenuMobile } from "./menu-mobile/menu-mobile";
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [ MenuMobile,],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  isOpen = false;

  constructor(private router: Router) {}

  toggleMenu() {
    this.isOpen = !this.isOpen;
  }

  route_to_start() {
    this.router.navigate(['/']);
  }

  onLinkClick() {
    this.toggleMenu();
  }
}
