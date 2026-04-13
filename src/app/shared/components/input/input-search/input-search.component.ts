import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';

@Component({
  selector: 'app-input-search',
  templateUrl: './input-search.component.html',
  styleUrls: ['./input-search.component.css']
})
export class InputSearchComponent {

  @Input() id: string = '';
  @Input() title: string = '';
  @Input() placeholder: string = '...';
  @Input() isRequired: boolean = false;
  @Input() isEnable: boolean = true;
  @Input() soeData: Array<SoeDTO> = [];
  @Input() abstractControl!: AbstractControl;

  @Output() selectedPersonalNumberEvent: EventEmitter<SoeDTO> = new EventEmitter();
  
  control!: FormControl;
  isNopegValid: boolean = false;
  isDropdownActive: boolean = false;
  isLoading: boolean = false;

  ngOnInit(): void {
    this.control = this.abstractControl as FormControl;
  }

  onFocus() {
    this.isDropdownActive = true;
  }

  onBlur() {
    setTimeout(() => {
      this.isDropdownActive = false;
    }, 250)
  }

  onSelectPersonalNumber(item: SoeDTO): void {
    this.selectedPersonalNumberEvent.emit(item);
    this.control.patchValue(item.personalNumber);
  }
}
