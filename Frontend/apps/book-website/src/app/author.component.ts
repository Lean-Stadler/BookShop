import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-author',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header>
      <a routerLink="/" class="brand">BOOKSHOP</a>
      <a routerLink="/">← Startseite</a>
    </header>

    <main>
      <p class="eyebrow">Hinter der Buchreihe</p>
      <h1>Über den Autor</h1>

      <article class="author-card">
        <div class="portrait">Autorenporträt folgt</div>

        <div class="info">
  <h2>Lean Stadler</h2>

  <h3>Projekt</h3>
  <p>
    Mit 15 Jahren habe ich angefangen, mein erstes Buch zu schreiben.
    Mich hat fasziniert, wie aus meinen eigenen Ideen eine Geschichte
    entstehen kann. Aus dieser ersten Geschichte wurde der Wunsch,
    eine ganze Buchreihe zu schreiben. <br>
    Nun bin ich bereits an der Veröffentlichung des ersten Bands und an der Planung des zweiten dran. Der ganze Prozess macht mir extrem
    viel Spass und hilft mir und meiner Gesundheit enorm.<br>
    
  </p>
  <h4>Schwierigkeiten</h4>
  <p>
    Ich hatte am Anfang Mühe, meine persönlichen Vorstellungen auf ein Blatt Papier zu schreiben, und daraus eine sinnvolle
    Gliederung zu finden, welche auch für andere sichtbar wirkt. Das war viellleicht sogar auch die grösste Schwachstelle von allen.
    <br> Was mir ebenfalls viel Mühe bereitet hat, ist das Formulieren und das Wechseln zwischen unterschiedlichen Synonymen und Textstellungen. Teils musste ich sogar künstliche Intelligenz nach Synonymen oder Hilfestellungen fragen, was mich etwas enttäuschte.<br>

  </p>
  <h3>Band 1</h3>
  <p>
    Der erste Band stellt gleich viele Emotionen auf die Probe. Elyas abneigliche Art, seine unausstehlichen Agressionen und Verluste 
  </p>
  <p>
    Aktuell bereite ich die Veröffentlichung von Band 1 vor.
    Ein Erscheinungstermin steht noch nicht fest.
  </p>

  <a class="button" routerLink="/buecher">Band 1 entdecken →</a>
</div>
      </article>
    </main>
  `,
  styles: `
    :host {
      display: block;
      min-height: 100svh;
      background: #111116;
    }

    header {
      display: flex;
      justify-content: space-between;
      gap: 20px;
      padding: 24px clamp(20px, 5vw, 80px);
      border-bottom: 1px solid #302937;
      font-size: 13px;
    }

    .brand { font-weight: 800; letter-spacing: .06em; }
    header a:last-child, .eyebrow { color: #c6afea; }

    main {
      max-width: 1100px;
      margin: auto;
      padding: 64px 24px;
    }

    .eyebrow {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: .18em;
    }

    h1 { font-size: clamp(28px, 4vw, 42px); }

    .author-card {
      display: grid;
      grid-template-columns: 260px 1fr;
      gap: 40px;
      padding: 32px;
      border: 1px solid #38303f;
      border-radius: 8px;
      background: #1b1822;
    }

    .portrait {
      display: grid;
      place-items: center;
      aspect-ratio: 4 / 5;
      align-self: start;
      border: 1px dashed #806895;
      background: #282032;
      color: #c6afea;
      font-size: 13px;
    }

    .info { align-self: center; }
    .info h2 { margin-top: 0; }
    .info p { color: #bdb2c8; line-height: 1.7; }

    .button {
      display: inline-block;
      padding: 12px 18px;
      border-radius: 5px;
      background: #bea4e8;
      color: #191220;
      font-weight: 600;
    }

    @media (max-width: 700px) {
      .author-card {
        grid-template-columns: 1fr;
        gap: 24px;
        padding: 24px;
      }

      .portrait { width: min(220px, 100%); }
    }
  `,
})
export class AuthorComponent { }
