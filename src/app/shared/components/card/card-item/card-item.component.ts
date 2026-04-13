import { Component, Input } from '@angular/core';
import { environment } from 'src/environments/environment.development';

@Component({
  selector: 'app-card-item',
  templateUrl: './card-item.component.html',
  styleUrls: ['./card-item.component.css']
})
export class CardItemComponent {

  @Input() title: string = '';
  @Input() auditType: string = '';
  @Input() bgColor: string = '';
  @Input() src: string = '';
  @Input() alt: string = '';
  @Input() data: number | undefined = undefined;

  readonly showImageUrl: string = environment.mediaUrl + '/preview/';
  
}
