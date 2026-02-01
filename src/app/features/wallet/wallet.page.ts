import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { WalletTransaction } from '../../core/models/wallet.models';

@Component({
  standalone: true,
  selector: 'app-wallet',
  imports: [CommonModule, RouterModule],
  templateUrl: './wallet.page.html',
  styleUrl: './wallet.page.scss'
})
export class WalletPage {

  saldoMXC = signal(1280);

  transactions = signal<WalletTransaction[]>([
    {
      id: '1',
      type: 'credit',
      amount: 500,
      description: 'Adicionar MXC',
      createdAt: '2026-01-20'
    },
    {
      id: '2',
      type: 'debit',
      amount: 120,
      description: 'Chamada com host',
      createdAt: '2026-01-19'
    },
    {
      id: '3',
      type: 'debit',
      amount: 80,
      description: 'Chamada com host',
      createdAt: '2026-01-18'
    }
  ]);
}
