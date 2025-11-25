import { Component } from '@angular/core';
import { HeadlineBtn } from "../../../shared/text/headline-btn/headline-btn";
import { Typografie } from "../../../shared/text/typografie/typografie";
import { CommonModule } from '@angular/common';
import { FadeUpDirective } from "../../../../directive/fade-up.directive";

@Component({
  selector: 'app-feedback',
  imports: [HeadlineBtn, Typografie, CommonModule, FadeUpDirective],
  templateUrl: './feedback.html',
  styleUrl: './feedback.scss',
})
export class Feedback {
   language: boolean = true;
  slides = [1, 2, 3];
  currentSlide = 0;

  feedbacks: Array<any> = [
    {
      text: 'Die Zusammenarbeit mit Adrian war sehr angenehm und produktiv. Er bringt Themen schnell und strukturiert voran und hat uns bei Join technisch wie auch organisatorisch unterstützt. Bei Fragen war er immer sofort ansprechbar – das hat das Team echt weitergebracht.',
      partner: 'Josy Krüger',
    },
    {
      text: 'Adrian ist jemand, auf den man sich jederzeit verlassen kann. Er denkt mit, arbeitet sauber und bringt oft auch neue Ideen ein, die weiterhelfen. Vor allem seine ruhige und lösungsorientierte Art ist im Team extrem wertvoll.',
      partner: 'Rico Abitz',
    },
    {
      text: 'Adrian lernt extrem schnell und setzt Dinge direkt um. Auch wenn er selbst viel auf dem Tisch hat, nimmt er sich Zeit für andere im Team. Man kann sich jederzeit auf ihn verlassen – fachlich und menschlich.',
      partner: 'Fabian Wilde',
    },
  ];

  imgBack() {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }

  imgForward() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  getTransform(index: number): string {
    const totalSlides = this.slides.length;
    let positionDiff = (index - this.currentSlide + totalSlides) % totalSlides;

    if (positionDiff > totalSlides / 2) {
      positionDiff -= totalSlides;
    }

    if (positionDiff === 0) {
      return 'translateX(0%) scale(1.2)';
    } else if (positionDiff === 1) {
      return 'translateX(130%)';
    } else if (positionDiff === 2) {
      return 'translateX(230%)';
    } else if (positionDiff === -1) {
      return 'translateX(-130%)';
    } else if (positionDiff === -2) {
      return 'translateX(-230%)';
    } else {
      return 'translateX(0%) scale(0)';
    }
  }

  isHidden(index: number): boolean {
    const totalSlides = this.slides.length;
    let positionDiff = (index - this.currentSlide + totalSlides) % totalSlides;

    if (positionDiff > totalSlides / 2) {
      positionDiff -= totalSlides;
    }

    return Math.abs(positionDiff) > 2;
  }

  getPointColor(index: number): string {
    return index === this.currentSlide ? '#3DCFB6' : '';
  }
}
