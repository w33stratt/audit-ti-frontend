import { animate, style, transition, trigger } from '@angular/animations';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.css'],
  animations: [
    trigger('fadeSlideTop', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-24px)' }),
        animate(
          200,
          style({ opacity: 1, transform: 'translateY(0)' })
        )
      ])
    ]),
  ]
})
export class ModalComponent {

  @Input() title: string = '';
}
