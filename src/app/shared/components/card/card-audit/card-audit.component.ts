import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-audit',
  templateUrl: './card-audit.component.html',
  styleUrls: ['./card-audit.component.css']
})
export class CardAuditComponent {

  @Input() title: string = '';
  
}
