import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { SelezioneService } from '../../services/selezione-service';
import { BranoService } from '../../services/brano-service';

@Component({
  imports: [FormsModule, DecimalPipe],
  selector: 'app-selezione',
  styleUrl: './selezione.css',
  templateUrl: './selezione.html',
})
export class Selezione {
  selezione = inject(SelezioneService);
  private service = inject(BranoService);
  utente = '';
  esito = signal('');

  conferma() {
    this.service.creaPlaylist({
        utente: this.utente,
        totale: this.selezione.totale,
        brani: this.selezione.brani.map(p => p.id)  // solo gli id
      })
      .subscribe({
        next: r => { this.esito.set('Playlist n. ' + r.id);
                     this.selezione.svuota(); },
        error: e => this.esito.set('Errore ' + e.status)
      });
  }
}