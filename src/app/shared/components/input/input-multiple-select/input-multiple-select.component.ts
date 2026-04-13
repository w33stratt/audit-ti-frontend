import { Component, Input, OnInit } from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { ItemSelectedDTO } from './dtos/item-selected.dto';

@Component({
  selector: 'app-input-multiple-select',
  templateUrl: './input-multiple-select.component.html',
  styleUrls: ['./input-multiple-select.component.css']
})
export class InputMultipleSelectComponent implements OnInit {

  @Input() id: string = '';
  @Input() title: string = '';
  @Input() isRequired: boolean = false;
  @Input() isEnable: boolean = true;
  @Input() data: Array<ItemSelectedDTO> = [];
  @Input() selectedItems: Array<ItemSelectedDTO> = [];
  @Input() abstractControl!: AbstractControl;
  
  control!: FormControl;
  dropdownSettings: IDropdownSettings = <IDropdownSettings>{};

  ngOnInit(): void {
    this.control = this.abstractControl as FormControl;

    this.dropdownSettings = {
      singleSelection: false,
      idField: 'uniqueId',
      textField: 'name',
      enableCheckAll: false,
      itemsShowLimit: 10,
      limitSelection: 10,
      allowSearchFilter: true
    };
  }

  onItemSelect(): void {
    const data = this.selectedItems.map((item: ItemSelectedDTO) => item.uniqueId);
    this.control.patchValue(data);
  }

  onItemDeSelect(): void {
    const data = this.selectedItems.map((item: ItemSelectedDTO) => item.uniqueId);
    this.control.patchValue(data);
  }
}