import { Component, Input, OnInit } from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';

@Component({
  selector: 'app-toggle-my-project',
  templateUrl: './toggle-my-project.component.html',
  styleUrls: ['./toggle-my-project.component.css']
})
export class ToggleMyProjectComponent implements OnInit {

  @Input() abstractControl!: AbstractControl;
  
  control!: FormControl;

  ngOnInit(): void {
    this.control = this.abstractControl as FormControl;
  }
}
