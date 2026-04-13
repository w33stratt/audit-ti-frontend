import { Component, Input, OnInit } from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';

@Component({
  selector: 'app-input-radio',
  templateUrl: './input-radio.component.html',
  styleUrls: ['./input-radio.component.css']
})
export class InputRadioComponent implements OnInit {

  @Input() id: string = '';
  @Input() title: string = '';
  @Input() abstractControl!: AbstractControl;
  
  control!: FormControl;

  ngOnInit(): void {
    this.control = this.abstractControl as FormControl;
  }
}
