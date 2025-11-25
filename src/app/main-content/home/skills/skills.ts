import { Component, ElementRef } from '@angular/core';
import { HeadlineBtn } from "../../../shared/text/headline-btn/headline-btn";
import { Typografie } from "../../../shared/text/typografie/typografie";
import { CommonModule } from '@angular/common';
import { FadeUpDirective } from "../../../../directive/fade-up.directive";

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-skills',
  imports: [HeadlineBtn, Typografie, CommonModule, FadeUpDirective],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  skills = [
    {
      name: "Frontend Engineering",
      detail: 'Modulare UI-Architekturen mit Angular, GSAP & Three.js',
      skill: 90
    },
    {
      name: "Backend Engineering",
      detail: 'APIs, Authentifizierung, Datenmodellierung in Python & Django',
      skill: 80
    },
    {
      name: "DevSecOps & Automation",
      detail: 'CI/CD Pipelines, Containerisierung, Monitoring & Security',
      skill: 70
    }
  ];

  frontendSkills = [
    "/img/skills/frontend/icons8-html-5-48.png",
    "/img/skills/frontend/icons8-javascript-48.png",
    "/img/skills/frontend/icons8-css3-48.png",
    "/img/skills/frontend/icons8-angularjs-48.png",
    "/img/skills/frontend/icons8-firebase-48.png",
    "/img/skills/frontend/icons8-typoskript-48.png",
    "/img/skills/frontend/icons8-git-48.png",
  ];

  backendSkills = [
    "/img/skills/backend/icons8-cloud-48.png",
    "/img/skills/backend/icons8-django-24.png",
    "/img/skills/backend/icons8-docker-48.png",
    "/img/skills/backend/icons8-linux-48.png",
    "/img/skills/backend/icons8-postgresql-48.png",
    "/img/skills/backend/icons8-python-48.png",
    "/img/skills/backend/icons8-redis-48.png",
    "/img/skills/backend/icons8-sql-48.png",
  ];

  devsecopsSkills = [
    "/img/skills/devsecops/icons8-cybersicherheit-68.png",
    "img/skills/devsecops/cd_cd.png",
    "/img/skills/devsecops/icons8-terminal-48.png",
    "/img/skills/devsecops/yaml (1).png",
    "/img/skills/backend/icons8-linux-48.png",
    "/img/skills/backend/icons8-python-48.png",
    "/img/skills/backend/icons8-docker-48.png",
    "/img/skills/backend/icons8-cloud-48.png",
  ];

  additionallySkills = [
    "/img/skills/additionally/icons8-datenschutz-48.png"
  ];

  private triggers: ScrollTrigger[] = [];

  constructor(private el: ElementRef) { }

  ngAfterViewInit() {
    const host: HTMLElement = this.el.nativeElement;

    const skills = host.querySelectorAll('.skill');

    skills.forEach((skill: Element) => {
      const span = skill.querySelector('span') as HTMLElement;
      const fill = skill.querySelector('.fill') as HTMLElement;
      if (!span || !fill) return;

      const endValue = Number(span.innerText.replace('%', ''));

      // initialer Zustand (keine HTML-Änderung!)
      gsap.set(fill, { width: '0%' });
      span.innerText = '0%';

      const obj = { value: 0 }; // zum Hochzählen

      const trigger = ScrollTrigger.create({
        trigger: skill,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          // Balken animieren
          gsap.to(fill, {
            width: `${endValue}%`,
            duration: 1.2,
            ease: 'power3.out'
          });

          // Zahl hochzählen
          gsap.to(obj, {
            value: endValue,
            duration: 1.2,
            ease: 'power3.out',
            onUpdate: () => {
              span.innerText = `${Math.floor(obj.value)}%`;
            }
          });
        }
      });

      this.triggers.push(trigger);
    });

    setTimeout(() => ScrollTrigger.refresh(), 100);
  }

  ngOnDestroy() {
    this.triggers.forEach(t => t.kill());
  }
}
