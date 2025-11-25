import { Component, ElementRef, ViewChild } from '@angular/core';
import { HeadlineBtn } from "../../../shared/text/headline-btn/headline-btn";
import { Typografie } from "../../../shared/text/typografie/typografie";
import { GsapBtn } from "../../../shared/btns/gsap-btn/gsap-btn";
import { ThreeCanvas } from "../../../three-content/three-canvas/three-canvas";

@Component({
  selector: 'app-start-section',
  imports: [HeadlineBtn, Typografie, GsapBtn, ThreeCanvas],
  templateUrl: './start-section.html',
  styleUrl: './start-section.scss',
})
export class StartSection {

}
