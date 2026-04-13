import { Component, Input, OnInit } from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';

@Component({
  selector: 'app-input-number',
  templateUrl: './input-number.component.html',
  styleUrls: ['./input-number.component.css']
})
export class InputNumberComponent implements OnInit {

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
