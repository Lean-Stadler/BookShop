import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-donate',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header>
      <a routerLink="/">BOOKSHOP</a>
      <a routerLink="/">← Startseite</a>
    </header>

    <main>
      <p class="eyebrow">Unterstütze die Geschichte</p>
      <h1>Hilf den Schatten,<br />lebendig zu werden.</h1>

      <p class="intro">
        Mit deiner Unterstützung hilfst du einem unabhängigen Schweizer
        Autor, seine Buchreihe weiterzuentwickeln.
      </p>

      <section class="donation-card">
        <div class="sticker-placeholder">
          Sticker-Set
          <small>Illustrationen folgen</small>
        </div>

        <div>
          <span class="badge">Ein kleines Dankeschön</span>
          <h2>Support-Sticker</h2>
          <p>
            Für jede Spende von <strong>mehr als CHF 20.–</strong>
            erhältst du als Dankeschön ein Sticker-Set per Post.
          </p>
          <p>
            Nach deiner Spende benötigen wir deine Versandadresse,
            damit dein Set bei dir ankommt.
          </p>

          <button disabled>Spendenmöglichkeit folgt</button>

          <p class="note">
            Die Spendenfunktion ist noch nicht freigeschaltet.
            Versandgebiete und Lieferzeiten werden vor dem Start bekanntgegeben.
          </p>
        </div>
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
      max-width: 1000px;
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
      font-size: clamp(32px, 5vw, 52px);
      line-height: 1.15;
    }

    p {
      color: #bdb2c8;
      line-height: 1.7;
    }

    .intro { max-width: 620px; }

    .donation-card {
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: 40px;
      margin-top: 40px;
      padding: 32px;
      border: 1px solid #554065;
      border-radius: 8px;
      background: #1b1822;
    }

    .sticker-placeholder {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 12px;
      min-height: 280px;
      background: #282032;
      border: 1px dashed #806895;
      border-radius: 8px;
      color: #dfcef5;
      font-size: 24px;
    }

    .sticker-placeholder small {
      font-size: 12px;
      color: #a398af;
    }

    .badge {
      color: #c6afea;
      font-size: 12px;
    }

    h2 { font-size: 28px; }
    strong { color: #dfcef5; }

    button {
      padding: 14px 24px;
      border: 0;
      border-radius: 5px;
      background: #bea4e8;
      color: #191220;
      font: inherit;
      opacity: .55;
      cursor: not-allowed;
    }

    .note { font-size: 12px; }

    @media (max-width: 700px) {
      .donation-card {
        grid-template-columns: 1fr;
        padding: 24px;
      }
    }
  `,
})
export class DonateComponent { }
