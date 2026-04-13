import { Component, Input, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-input-text',
  templateUrl: './input-text.component.html',
  styleUrls: ['./input-text.component.css']
})
export class InputTextComponent implements OnInit {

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
