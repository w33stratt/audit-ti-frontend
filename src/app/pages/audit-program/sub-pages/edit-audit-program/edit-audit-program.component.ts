import { Component } from '@angular/core';
import { Location } from '@angular/common';

@Component({
  selector: 'app-edit-audit-program',
  templateUrl: './edit-audit-program.component.html',
  styleUrls: ['./edit-audit-program.component.css']
})
export class EditAuditProgramComponent {

  constructor(
    private readonly location: Location,
  ) { }
}
