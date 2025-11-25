import { Component, Input } from '@angular/core';
import { Typografie } from "../typografie/typografie";

@Component({
  selector: 'app-headline-btn',
  imports: [Typografie],
  templateUrl: './headline-btn.html',
  styleUrl: './headline-btn.scss',
})
export class HeadlineBtn {
  @Input() text: string = '';
}
