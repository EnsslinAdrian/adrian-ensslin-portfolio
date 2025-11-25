import { Component, Input } from '@angular/core';
import { Typografie } from "../../text/typografie/typografie";

@Component({
  selector: 'app-green-border-btn',
  imports: [Typografie],
  templateUrl: './green-border-btn.html',
  styleUrl: './green-border-btn.scss',
})
export class GreenBorderBtn {
  @Input() text: string = "";
}
