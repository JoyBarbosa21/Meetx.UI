import {
  ChangeDetectionStrategy,
  Component,
  signal
} from '@angular/core';
import { CommonModule } from '@angular/common';

export interface CallItem {
  nome: string;
  status: 'Online' | 'Offline';
  description: string;
  valorMXC: string;
  images: string[];
  currentImageIndex: number;
}

@Component({
  selector: 'app-calls-feed',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calls-feed.page.html',
  styleUrl: './calls-feed.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CallsFeedPage {

  currentImageIndex = signal<number[]>([]);
  private isDragging = false;
  private startX = 0;
  private scrollLeft = 0;
  
  // 🔹 Mock de chamadas
  private readonly cards = signal<CallItem[]>([
    {
      nome: 'Chamada Rápida',
      status: 'Online',
      description: 'Conecte-se rapidamente com um especialista disponível agora.',
      valorMXC: '$25',
      images: [
        'https://picsum.photos/400/300?random=1',
        'https://picsum.photos/400/300?random=2'
      ],
      currentImageIndex: 0
    },
    {
      nome: 'Consultoria Premium',
      status: 'Online',
      description: 'Sessão aprofundada para resolver problemas complexos.',
      valorMXC: '$60',
      images: [
        'https://picsum.photos/400/300?random=3',
        'https://picsum.photos/400/300?random=4'
      ],
      currentImageIndex: 0
    },
    {
      nome: 'Agendamento',
      status: 'Offline',
      description: 'Agende uma chamada para o melhor horário.',
      valorMXC: '$40',
      images: [
        'https://picsum.photos/400/300?random=5'
      ],
      currentImageIndex: 0
    }
  ]);

  readonly cardsList = this.cards;

  onImageScroll(event: Event, cardIndex: number) {
    const element = event.target as HTMLElement;
    const scrollLeft = element.scrollLeft;
    const width = element.clientWidth;

    const imageIndex = Math.round(scrollLeft / width);

    const current = [...this.currentImageIndex()];
    current[cardIndex] = imageIndex;

    this.currentImageIndex.set(current);
  }

  scrollNext(cardIndex: number) {
    const carousels = document.querySelectorAll<HTMLElement>('.image-carousel');
    const el = carousels[cardIndex];

    if (!el) return;

    el.scrollBy({
      left: el.clientWidth,
      behavior: 'smooth'
    });
  }

  scrollPrev(cardIndex: number) {
    const carousels = document.querySelectorAll<HTMLElement>('.image-carousel');
    const el = carousels[cardIndex];

    if (!el) return;

    el.scrollBy({
      left: -el.clientWidth,
      behavior: 'smooth'
    });
  }
  
}
