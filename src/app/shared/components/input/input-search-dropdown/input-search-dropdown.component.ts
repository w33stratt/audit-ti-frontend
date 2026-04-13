import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';
import { BehaviorSubject, debounceTime } from 'rxjs';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';

type Event = {
  term: string;
  items: Array<any>;
}

@Component({
  selector: 'app-input-search-dropdown',
  templateUrl: './input-search-dropdown.component.html',
  styleUrls: ['./input-search-dropdown.component.css']
})
export class InputSearchDropdownComponent implements OnInit {

  @Input() id: string = '';
  @Input() title: string = '';
  @Input() placeholder: string = '';
  @Input() bindValue: string = '';
  @Input() bindLabel: string = '';
  @Input() isRequired: boolean = false;
  @Input() isEnable: boolean = true;
  @Input() loading: boolean = false;
  @Input() items: Array<any> = [];

  @Input() abstractControl!: AbstractControl;

  @Output() getEventData: EventEmitter<object> = new EventEmitter<object>();
  
  control!: FormControl;
  userInfo: SoeDTO = <SoeDTO>{};
  searchQuery$: BehaviorSubject<string> = new BehaviorSubject<string>('');

  constructor(
    private readonly localStorageService: LocalStorageService,
  ) {
    this.searchQuery$
      .pipe(debounceTime(500)) // Adjust the debounce time as needed (500 milliseconds in this example)
      .subscribe((searchTerm: string) => {
        // Perform your search operation here
        if (searchTerm) {
          this.getEventData.emit({
            myProject: this.userInfo.personalNumber,
            keyword: searchTerm
          });
        }
      });
  }

  ngOnInit(): void {
    this.control = this.abstractControl as FormControl;

    this.getUserDataFromLocalStorage();
  }

  getUserDataFromLocalStorage(): void {
    const userInfo: any = { ...this.localStorageService.getData(LocalServiceConst.USER_INFO) };
    this.userInfo = JSON.parse(userInfo.result);
  }

  onChangeQuery(event: Event) {
    this.loading = true

    if (event.term) {
      this.searchQuery$.next(event.term)
    } else {
      this.getEventData.emit({
        myProject: this.userInfo.personalNumber
      });
    }
  }
}
