import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-input-upload-file',
  templateUrl: './input-upload-file.component.html',
  styleUrls: ['./input-upload-file.component.css']
})
export class InputUploadFileComponent {

  @Input() id: string = '';
  @Input() title: string = '';
  @Input() text: string = '';
  @Input() allowedExtension: string = '';
  @Input() isEnable: boolean = true;
  @Input() isRequired: boolean = false;

  @Output() onFileChangeEvent: EventEmitter<any> = new EventEmitter<any>();

  onFileChange(event: any): void {
    this.onFileChangeEvent.emit(event);
  }
}
