import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-typografie',
  imports: [
    CommonModule
  ],
  templateUrl: './typografie.html',
  styleUrl: './typografie.scss',
})
export class Typografie {
  @Input() text: string | undefined = '';
  @Input() size: 'xsmall' | 'small' | 'medium' | 'xmedium' | 'large' = 'xmedium';
  @Input() color: 'white' | 'white-70' | 'white-80' | 'black' | 'black-70' | 'green' | 'red' | "blue" = 'black';
  @Input() weight: 100 | 400 | 500 | 600 | 700 | 800 | 900  = 400;
  @Input() align: 'left' | 'center' | 'right' = 'left';


  // Code Example: <typography text="Hello World" size="large" color="white" [weight]="600" [align]="'left'"></typography>
}
