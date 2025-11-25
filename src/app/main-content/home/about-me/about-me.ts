import { Component } from '@angular/core';
import { Typografie } from "../../../shared/text/typografie/typografie";
import { FadeUpDirective } from "../../../../directive/fade-up.directive";

@Component({
  selector: 'app-about-me',
  imports: [Typografie, FadeUpDirective],
  templateUrl: './about-me.html',
  styleUrl: './about-me.scss',
})
export class AboutMe {

}
