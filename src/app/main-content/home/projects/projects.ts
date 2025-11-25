import { Component, ElementRef, ViewChild } from '@angular/core';
import { HeadlineBtn } from "../../../shared/text/headline-btn/headline-btn";
import { Typografie } from "../../../shared/text/typografie/typografie";
import { CommonModule } from '@angular/common';
import { GsapProjectBtn } from "../../../shared/btns/gsap-project-btn/gsap-project-btn";
import { FadeUpDirective } from "../../../../directive/fade-up.directive";

@Component({
  selector: 'app-projects',
  imports: [HeadlineBtn, Typografie, CommonModule, GsapProjectBtn, FadeUpDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  projects: Array<any> = [
    {
      title: 'E-Commerce Plattform',
      description: 'Ein spezialisierter B2B-Webshop für Naturstein- und Bodenprodukte, vollständig angebunden an ein ERP-System. Produktdaten, Lagerstände und Bestellungen werden automatisch synchronisiert – für effizienten und skalierbaren Vertrieb im Handwerksbereich.',
      skills: ['Angular', 'TypeScript', 'Python', 'Django'],
      image: '/img/projects/fs_schleiftechnick 1.png',
      liveTestUrl: 'https://fs-schleiftechnik.de/',
      githubUrl: ''
    },
    // {
    //   title: 'Videoflix',
    //   description: 'Eine Streaming-Plattform im Netflix-Stil. Nutzer können Videos hochladen, streamen und verwalten. Das Projekt wurde als Fullstack-Abschlussarbeit umgesetzt, inklusive Authentifizierung und Datenbankintegration.',
    //   skills: ['Angular', 'Python', 'Django', 'TypeScript'],
    //   image: '/img/projects/videoflix.png',
    //   liveTestUrl: 'https://dabubble-380.developerakademie.net/angular-projects/dabubble/',
    //   githubUrl: 'https://github.com/EnsslinAdrian/Videoflix-Frontend'
    // },
    {
      title: 'DaBubble',
      description: 'Ein Echtzeit-Chat-Messenger mit Server- und Kanalstruktur – inspiriert von Discord. Nutzer können eigene Räume erstellen, Nachrichten live austauschen und in Gruppen kommunizieren. Ideal für Teams und Communities.',
      skills: ['Angular', 'Firebase', 'TypeScript', 'SCSS'],
      image: '/img/projects/daBubble.png',
      liveTestUrl: 'https://dabubble-380.developerakademie.net/angular-projects/dabubble/',
      githubUrl: 'https://github.com/EnsslinAdrian/DABubble'
    },
    {
      title: 'Join',
      description: 'Ein digitaler Task-Manager im Kanban-Stil. Aufgaben lassen sich per Drag & Drop organisieren, mit Nutzern und Kategorien verknüpfen. Fokus auf einfache Bedienung, klare Struktur und schnelle Übersicht im Projektalltag.',
      skills: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
      image: '/img/projects/join-image.png',
      liveTestUrl: 'https://join-208.developerakademie.net/Join/index.html',
      githubUrl: 'https://github.com/EnsslinAdrian/Join'
    },
    {
      title: 'JetFire',
      description: 'Ein 2D-Spiel, in dem Spieler Gegner bekämpfen und Hindernisse überwinden, um das Ziel zu erreichen. Actionreich und objektorientiert.',
      skills: ['HTML', 'CSS', 'JavaScript', 'Objektorientierte Programmierung'],
      image: '/img/projects/jetFire.png',
      liveTestUrl: 'https://adrian-ensslin.developerakademie.net/JetFire/',
      githubUrl: 'https://github.com/EnsslinAdrian/JetFire'
    },
  ];


  @ViewChild('slider', { static: false }) slider!: ElementRef;

  currentIndex = 0;
  isAtStart = true;
  isAtEnd = false;

  ngAfterViewInit() {
    this.updateButtonState();
  }

  private getSlideWidth() {
    const slider = this.slider.nativeElement;
    const firstSlide = slider.children[0];

    const slideWidth = firstSlide.offsetWidth;

    const style = window.getComputedStyle(slider);
    const gap = parseInt(style.gap || "0");

    return slideWidth + gap;
  }

  private scrollToIndex() {
    const slider = this.slider.nativeElement;
    const width = this.getSlideWidth();

    slider.scrollTo({
      left: this.currentIndex * width,
      behavior: 'smooth'
    });
  }

  private updateButtonState() {
    this.isAtStart = this.currentIndex === 0;
    this.isAtEnd = this.currentIndex === this.projects.length - 1;
  }

  slideLeft() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.scrollToIndex();
      this.updateButtonState();
    }
  }

  slideRight() {
    if (this.currentIndex < this.projects.length - 1) {
      this.currentIndex++;
      this.scrollToIndex();
      this.updateButtonState();
    }
  }
}
