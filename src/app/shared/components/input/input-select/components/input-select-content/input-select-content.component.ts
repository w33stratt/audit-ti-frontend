import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-input-select-content',
  templateUrl: './input-select-content.component.html',
  styleUrls: ['./input-select-content.component.css']
})
export class InputSelectContentComponent {

  @Input() value: string | number = '';
  @Input() title: string | number = '';
}
