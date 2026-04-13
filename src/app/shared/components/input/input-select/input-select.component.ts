import { Component, ContentChildren, Input, OnInit, QueryList } from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';
import { InputSelectContentComponent } from './components/input-select-content/input-select-content.component';

@Component({
  selector: 'app-input-select',
  templateUrl: './input-select.component.html',
  styleUrls: ['./input-select.component.css']
})
export class InputSelectComponent implements OnInit {

  @Input() id: string = '';
  @Input() title: string = '';
  @Input() isRequired: boolean = false;
  @Input() isEnable: boolean = true;
  
  @ContentChildren(InputSelectContentComponent) options: QueryList<InputSelectContentComponent> | undefined;

  @Input() abstractControl!: AbstractControl;
  
  control!: FormControl;

  ngOnInit(): void {
    this.control = this.abstractControl as FormControl;
  }
}
