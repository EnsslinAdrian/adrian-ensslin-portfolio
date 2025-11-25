import { Component } from '@angular/core';
import { HeadlineBtn } from "../../../shared/text/headline-btn/headline-btn";
import { Typografie } from "../../../shared/text/typografie/typografie";
import { FadeUpDirective } from "../../../../directive/fade-up.directive";

@Component({
  selector: 'app-contact',
  imports: [HeadlineBtn, Typografie, FadeUpDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {

}
