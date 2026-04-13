import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { AbstractControl, FormArray, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { 
  faPhotoFilm,
  faXmark,
  faTrash,
  faPencil
} from '@fortawesome/free-solid-svg-icons';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { environment } from 'src/environments/environment.development';

@Component({
  selector: 'app-editor-custom',
  templateUrl: './editor-custom.component.html',
  styleUrls: ['./editor-custom.component.css']
})
export class EditorCustomComponent implements OnInit, OnDestroy {

  @Input() isRequired: boolean = false;
  @Input() id: string = '';
  @Input() isEnable: boolean = true;
  @Input() title: string = '';
  @Input() abstractControl!: AbstractControl;

  faPhotoFilm = faPhotoFilm;
  faXmark = faXmark;
  faTrash = faTrash;
  faPencil = faPencil;

  private readonly unsubscribe$: Subject<void> = new Subject();

  messageUtil: MessageUtil = new MessageUtil;
  mediaUrlV2 = environment.mediaUrlV2;
  isEditImage: boolean = false;
  fileArray: Array<File | string> = [];

  contentForm: FormArray<FormControl<string>> = new FormArray<FormControl<string>>([]);

  constructor() { }

  ngOnInit(): void {
    this.contentForm = this.abstractControl as FormArray<FormControl<string>>;
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to reset this description?',
    icon: 'question',
  })
  resetForm(): void {
    this.contentForm.clear();
    this.fileArray = [];
  }

  onAddImage(event: Event, index?: number): void {
    const target = event.target as HTMLInputElement;
    const fileList = target.files as FileList;
    const file = fileList[0];

    // const allowedExtension = ['pdf', 'png', 'jpeg', 'jpg', 'doc', 'docx'];
    const allowedExtension = ['png', 'jpeg', 'jpg'];
    const extension = file.name.split('.')[file.name.split('.')?.length - 1];
    const size = file.size;

    if (allowedExtension.includes(extension)) {
      if (size <= 3000000) {
        if (index !== undefined && index > -1) {
          this.contentForm.at(index).setValue(URL.createObjectURL(file));
          this.fileArray[index] = file;
        } else {
          this.contentForm.push(new FormControl(URL.createObjectURL(file)) as FormControl<string>);
          this.fileArray.push(file);
        }
      } else {
        this.messageUtil.swalMessage('File size must be less than 3 MB', 'warning');
      }
    } else {
      this.messageUtil.swalMessage('Please, upload PNG, JPEG, or JPG files', 'warning');
    }
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this image?',
    icon: 'question',
  })
  deleteImage(index: number): void {
    this.contentForm.removeAt(index);
    this.fileArray.splice(index, 1);
  }
}