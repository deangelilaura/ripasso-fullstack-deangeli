import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { BranoService } from '../../services/brano-service';
import { Brano } from '../../models/brano';

@Component({
  imports: [RouterLink, DecimalPipe],
  selector: 'app-lista-brani',
  styleUrl: './lista-brani.css',
  templateUrl: './lista-brani.html',
})
export class ListaBrani implements OnInit {
  private service = inject(BranoService);
  brani = signal<Brano[]>([]);
  loading = signal(true);
  errore = signal('');

  ngOnInit() {
    this.service.getBrani().subscribe({
      next: dati => { this.brani.set(dati); this.loading.set(false); },
      error: err => { this.errore.set('Errore ' + err.status);
                      this.loading.set(false); }
    });
  }
}
