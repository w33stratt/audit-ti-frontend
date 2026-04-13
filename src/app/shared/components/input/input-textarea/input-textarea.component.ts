import { Component, Input, OnInit } from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';

@Component({
  selector: 'app-input-textarea',
  templateUrl: './input-textarea.component.html',
  styleUrls: ['./input-textarea.component.css']
})
export class InputTextareaComponent implements OnInit {

  @Input() id: string = '';
  @Input() title: string = '';
  @Input() placeholder: string = '...';
  @Input() isRequired: boolean = false;
  @Input() isEnable: boolean = true;
  @Input() rows: number = 3;
  @Input() cols : number = 0;
  @Input() abstractControl!: AbstractControl;
  
  control!: FormControl;

  ngOnInit(): void {
    this.control = this.abstractControl as FormControl;
  }

}
