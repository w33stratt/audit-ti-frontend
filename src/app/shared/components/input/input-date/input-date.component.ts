import { Component, Input } from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';

@Component({
  selector: 'app-input-date',
  templateUrl: './input-date.component.html',
  styleUrls: ['./input-date.component.css']
})
export class InputDateComponent {

  @Input() id: string = '';
  @Input() title: string = '';
  @Input() placeholder: string = '...';
  @Input() isRequired: boolean = false;
  @Input() isEnable: boolean = true;
  @Input() abstractControl!: AbstractControl;
  
  control!: FormControl;

  ngOnInit(): void {
    this.control = this.abstractControl as FormControl;
  }
}
