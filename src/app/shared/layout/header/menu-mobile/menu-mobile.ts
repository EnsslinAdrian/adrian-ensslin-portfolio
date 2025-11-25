import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-menu-mobile',
  imports: [],
  templateUrl: './menu-mobile.html',
  styleUrl: './menu-mobile.scss',
})
export class MenuMobile {
  @Input() open = false;
  @Output() closeMenu = new EventEmitter<void>();

  toggleMenu() {
    this.closeMenu.emit();
  }

  onOverlayClick() {
    this.closeMenu.emit(); // Klick außerhalb → schließen
  }
}
