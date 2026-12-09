import { Component, OnInit, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BranoService } from '../../services/brano-service';
import { Brano } from '../../models/brano';
import { SelezioneService } from '../../services/selezione-service';

@Component({
  selector: 'app-dettaglio-brano',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './dettaglio-brano.html'
})
export class DettaglioBrano implements OnInit {
  private route = inject(ActivatedRoute);
  private service = inject(BranoService);
  selezione = inject(SelezioneService);
  brano = signal<Brano | null>(null);
  errore = signal('');

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getBrano(id).subscribe({
      next: b => this.brano.set(b),
      error: e => this.errore.set(e.status === 404
        ? 'Brano inesistente' : 'Errore server')
    });
  }
}