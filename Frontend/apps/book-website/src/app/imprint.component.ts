import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-imprint',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header>
      <a routerLink="/">BOOKSHOP</a>
      <a routerLink="/">← Startseite</a>
    </header>

    <main>
      <p class="eyebrow">Rechtliche Informationen</p>
      <h1>Impressum</h1>

      <section>
        <h2>Verantwortlich für diese Webseite</h2>
        <address>
          Lean Stadler<br />
          
        </address>
      </section>

      <section>
        <h2>Kontakt</h2>
        <p>
          E-Mail: stadlerlean2010@gmail.com<br />
          
        </p>
      </section>

     

      <section>
        <h2>Urheberrechte</h2>
        <p>
          Die Rechte an Texten, Illustrationen und weiteren Inhalten
          liegen bei den jeweiligen Rechteinhabern.
          Eine Nutzung ausserhalb gesetzlich erlaubter Fälle
          bedarf deren Zustimmung.
        </p>
      </section>

      <section>
        <h2>Externe Links</h2>
        <p>
          Diese Webseite kann auf Angebote anderer Anbieter verweisen.
          Für deren Inhalte sind die jeweiligen Betreiber verantwortlich.
          Käufe über Amazon werden auf der Webseite von Amazon abgewickelt.
        </p>
      </section>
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
      padding: 24px;
      border-bottom: 1px solid #38303f;
      font-size: 13px;
    }

    main {
      max-width: 850px;
      margin: auto;
      padding: 64px 24px;
    }

    .eyebrow {
      color: #c6afea;
      text-transform: uppercase;
      letter-spacing: .16em;
      font-size: 11px;
    }

    h1 {
      font-size: clamp(32px, 5vw, 48px);
    }

    section {
      padding-block: 20px;
      border-bottom: 1px solid #38303f;
    }

    h2 {
      font-size: 20px;
    }

    p, address {
      color: #bdb2c8;
      line-height: 1.8;
      font-style: normal;
    }
  `,
})
export class ImprintComponent { }
