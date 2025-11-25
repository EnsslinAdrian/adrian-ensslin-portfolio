import { Component } from '@angular/core';
import { StartSection } from "./start-section/start-section";
import { AboutMe } from "./about-me/about-me";
import { Skills } from "./skills/skills";
import { Projects } from "./projects/projects";
import { Consulltation } from "./consulltation/consulltation";
import { Contact } from "./contact/contact";
import { Feedback } from "./feedback/feedback";

@Component({
  selector: 'app-home',
  imports: [StartSection, AboutMe, Skills, Projects, Consulltation, Contact, Feedback],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

}
