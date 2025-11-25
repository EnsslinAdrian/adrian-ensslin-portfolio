import { Routes } from '@angular/router';
import { Home } from './main-content/home/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'portfolio', component: Home,
    data: {
      title: 'Mein Portfolio',
      description: 'Willkommen auf meinem Portfolio. Hier finden Sie Informationen über meine Projekte und Fähigkeiten.',
      robots: 'index, follow'
    }
   },
  {
    path: 'impressum',
    loadComponent: () => import('./imprint/legal-notice/legal-notice').then(m => m.LegalNotice),
    data: {
      title: 'Impressum',
      description: 'Lesen Sie das Impressum dieser Webseite, um mehr über den Betreiber zu erfahren.',
      robots: 'noindex, nofollow'
    }
  },

  {
    path: 'datenschutz',
    loadComponent: () => import('./imprint/privacy-policy/privacy-policy').then(m => m.PrivacyPolicy),
    data: {
      title: 'Datenschutzerklärung',
      description: 'Lesen Sie Datenschutzerklärung dieser Webseite, um mehr über die Verarbeitung Ihrer Daten zu erfahren.',
      robots: 'noindex, nofollow'
    }
  }
];
