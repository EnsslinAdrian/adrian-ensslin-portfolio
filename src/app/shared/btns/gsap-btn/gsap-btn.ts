import { Component, ElementRef, Input, QueryList, ViewChildren } from '@angular/core';
import { gsap } from "gsap";
import { Typografie } from "../../text/typografie/typografie";

@Component({
  selector: 'app-gsap-btn',
  imports: [Typografie],
  templateUrl: './gsap-btn.html',
  styleUrl: './gsap-btn.scss',
})
export class GsapBtn {
  @ViewChildren('animatedBtn') buttons!: QueryList<ElementRef>;

  @Input() text: string = '';

  ngAfterViewInit(): void {
    this.buttons.forEach((buttonRef: any) => {
      const flair = buttonRef.nativeElement.querySelector('.button__flair');
      gsap.set(flair, { scale: 0 });
      this.setupButton(buttonRef.nativeElement);
    });
  }

  private setupButton(buttonElement: HTMLElement): void {
    const el = gsap.utils.selector(buttonElement);
    const flair = el(".button__flair")[0] as HTMLElement;

    if (!flair) return;

    const xSet = gsap.quickSetter(flair, "xPercent");
    const ySet = gsap.quickSetter(flair, "yPercent");

    const getXY = (e: MouseEvent) => {
      const { left, top, width, height } = buttonElement.getBoundingClientRect();

      const xTransformer = gsap.utils.pipe(
        gsap.utils.mapRange(0, width, 0, 100),
        gsap.utils.clamp(0, 100)
      );

      const yTransformer = gsap.utils.pipe(
        gsap.utils.mapRange(0, height, 0, 100),
        gsap.utils.clamp(0, 100)
      );

      return {
        x: xTransformer(e.clientX - left),
        y: yTransformer(e.clientY - top)
      };
    };

    buttonElement.addEventListener("mouseenter", (e: MouseEvent) => {
      const { x, y } = getXY(e);
      xSet(x);
      ySet(y);
      gsap.to(flair, {
        scale: 0.5, // Adjust the scale as needed
        duration: 0.4, // Animation duration
        ease: "power2.out"
      });
    });

    buttonElement.addEventListener("mouseleave", (e: MouseEvent) => {
      const { x, y } = getXY(e);
      gsap.killTweensOf(flair);
      gsap.to(flair, {
        xPercent: x,
        yPercent: y,
        scale: 0,
        duration: 0.3,
        ease: "power2.out"
      });
    });

    buttonElement.addEventListener("mousemove", (e: MouseEvent) => {
      const { x, y } = getXY(e);
      gsap.to(flair, { xPercent: x, yPercent: y, duration: 0.4, ease: "power2" });
    });
  }
}
