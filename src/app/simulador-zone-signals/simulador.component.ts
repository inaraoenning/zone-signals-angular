import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-simulador-sinais',
  standalone: true,
  imports: [CommonModule],
  styles: [
    `
      .container {
        display: flex;
        gap: 2rem;
        padding: 20px;
        font-family: sans-serif;
      }
      .coluna {
        flex: 1;
        padding: 20px;
        border: 1px solid #ccc;
        border-radius: 8px;
        background: #f9f9f9;
      }
      .bloco {
        padding: 15px;
        margin-bottom: 10px;
        border-radius: 4px;
        background: white;
        border: 1px solid #ddd;
        text-align: center;
        font-weight: bold;
        transition: background-color 0.3s;
      }
      button {
        padding: 10px 15px;
        cursor: pointer;
        background: #005b9f;
        color: white;
        border: none;
        border-radius: 4px;
        margin-top: 10px;
        width: 100%;
      }

      /* A mágica do piscar (flash) para simular o Angular atualizando a tela */
      .flash-ativo {
        animation: piscar 0.8s ease-out;
      }
      @keyframes piscar {
        0% {
          background-color: #ffeb3b;
          color: black;
          transform: scale(1.02);
        }
        100% {
          background-color: white;
          transform: scale(1);
        }
      }
    `,
  ],
  template: `
    <h2>Simulador: Zone.js vs Signals</h2>
    <div class="container">
      <div class="coluna">
        <h3>Modo Antigo (Zone.js)</h3>
        <p>Varrer a tela toda.</p>

        <div class="bloco" [class.flash-ativo]="animarZone">Header (Nome: {{ nomeZone }})</div>
        <div class="bloco" [class.flash-ativo]="animarZone">Sidebar</div>
        <div class="bloco" [class.flash-ativo]="animarZone">Main Content</div>
        <div class="bloco" [class.flash-ativo]="animarZone">Footer</div>

        <button (click)="mudarNomeZone()">Mudar Nome (Global)</button>
      </div>

      <div class="coluna">
        <h3>Modo Novo (Signals)</h3>
        <p>Atualização cirúrgica.</p>

        <div class="bloco" [class.flash-ativo]="animarSignal">
          Header (Nome: {{ nomeSignal() }})
        </div>
        <div class="bloco">Sidebar</div>
        <div class="bloco">Main Content</div>
        <div class="bloco">Footer</div>

        <button (click)="mudarNomeSignal()">Mudar Nome (Cirúrgico)</button>
      </div>
    </div>

    <div style="text-align: center; margin-top: 20px;">
      <button style="width: auto; background: #d32f2f;" (click)="resetar()">Resetar Tudo</button>
    </div>
  `,
})
export class SimuladorSinaisComponent {
  // === ESTADO DO ZONE.JS (Modo Antigo - Variáveis Comuns) ===
  nomeZone = 'João';
  animarZone = false;

  mudarNomeZone() {
    this.nomeZone = this.nomeZone === 'João' ? 'Inara' : 'João';
    // Simulando visualmente o Angular varrendo todos os componentes
    this.animarZone = true;
    setTimeout(() => (this.animarZone = false), 800);
  }

  // === ESTADO DOS SIGNALS (Modo Novo) ===
  nomeSignal = signal('João');
  animarSignal = false;

  mudarNomeSignal() {
    this.nomeSignal.set(this.nomeSignal() === 'João' ? 'Inara' : 'João');
    // Simulando visualmente o Signal atualizando apenas quem pediu o dado
    this.animarSignal = true;
    setTimeout(() => (this.animarSignal = false), 800);
  }

  // Limpa a tela
  resetar() {
    this.nomeZone = 'João';
    this.nomeSignal.set('João');
  }
}
