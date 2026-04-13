import { Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { lastValueFrom, Subject, takeUntil, tap } from 'rxjs';
import { 
  faXmark,
  faAngleRight
} from '@fortawesome/free-solid-svg-icons';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { UploadFileService } from 'src/app/core/services/upload-file.service';
import { MessageUtil } from 'src/app/core/utils/message.util';
import { LocalServiceConst } from 'src/app/shared/const/local-service.const';
import { EditorCustomComponent } from '../../../../shared/components/editor-custom/editor-custom.component';
import { Location } from '@angular/common';
import { ManageGuidanceService } from '../../services/manage-guidance.service';
import { GuidanceInsertBodyDTO } from '../../dtos/guidance-insert-body.dto';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { ActivatedRoute, Router } from '@angular/router';
import { ObjectDetailDTO } from 'src/app/core/dtos/object-detail.dto';
import { GuidanceDTO, GuidanceImagesDTO } from '../../dtos/guidance.dto';

@Component({
  selector: 'app-guidance-form',
  templateUrl: './guidance-form.component.html',
  styleUrls: ['./guidance-form.component.css']
})
export class GuidanceFormComponent implements OnInit, OnDestroy {

  @Input() title: string = '';
  @Input() isEnable: boolean = true;

  @ViewChild(EditorCustomComponent) childEditorCustom: EditorCustomComponent = new EditorCustomComponent;

  faXmark = faXmark;
  faAngleRight = faAngleRight;

  private readonly unsubscribe$: Subject<void> = new Subject();

  guidanceForm: FormGroup = <FormGroup>{};
  images: Array<string> = [];
  isLoading: boolean = false;
  userInfo: SoeDTO = <SoeDTO>{};
  messageUtil: MessageUtil = new MessageUtil;
  guidanceUniqueId: string = '';
  guidanceDataDetail: GuidanceDTO = <GuidanceDTO>{};

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly localStorageService: LocalStorageService,
    private readonly uploadFileService: UploadFileService,
    private readonly location: Location,
    private readonly guidanceService: ManageGuidanceService,
    private readonly router: Router,
    private readonly route: ActivatedRoute,
  ) {
    const guidanceUniqueId = this.route.snapshot.paramMap.get('uniqueId') as string;

    this.guidanceUniqueId = guidanceUniqueId;
  }

  ngOnInit(): void {
    this.createForm();
    this.initData();
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  initData(): void {
    this.getUserDataFromLocalStorage();

    if (this.guidanceUniqueId) this.getGuidanceDataById(this.guidanceUniqueId);
  }

  getUserDataFromLocalStorage(): void {
    const userInfo: any = { ...this.localStorageService.getData(LocalServiceConst.USER_INFO) };
    this.userInfo = JSON.parse(userInfo.result);
  }

  createForm(): void {
    this.guidanceForm = this.formBuilder.group({
      title: new FormControl<string>('', [Validators.required]),
      image: new FormArray<FormControl<Array<string>>>([], [Validators.required]),
    });
  }

  async uploadFile(file: File | string): Promise<void> {
    const formData = new FormData();

    formData.append('file', file);
    formData.append('projectName', 'audit-ti');
    formData.append('projectUser', this.userInfo.personalNumber);
    formData.append('publicStatus', 'public');

    if (typeof(file) === 'string') {
      this.images.push(file);
    } else {
      try {
        const response = await lastValueFrom(this.uploadFileService.storeDataV2(formData));
        this.images.push(response.file.filename);
      } catch (error) {
        this.messageUtil.swalMessage('There are several images that failed to upload', 'error');
      }
    }
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data?',
    icon: 'question',
  })
  async onSubmitData(): Promise<void> {
    this.isLoading = true;

    for (let i = 0; i < this.guidanceForm.value.image.length; i++) {
      await this.uploadFile(this.childEditorCustom.fileArray[i]);
    }
    const object: GuidanceInsertBodyDTO = {
      title: this.guidanceForm.value.title,
      image: this.images
    };
    this.guidanceService
      .storeGuidanceData(object)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Create data successfully', 'success');
            this.router.navigate(['/manage-guidance']);
          },
          error: (_) => {
            this.isLoading = false;
            this.messageUtil.swalMessage('Create data failed', 'error');
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe()
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to update this data?',
    icon: 'question',
  })
  async onUpdateData(): Promise<void> {
    this.isLoading = true;

    for (let i = 0; i < this.guidanceForm.value.image.length; i++) {
      await this.uploadFile(this.childEditorCustom.fileArray[i]);
    }
    const object = {
      title: this.guidanceForm.value.title,
      images: this.childEditorCustom.fileArray.map((item: File | string, idx: number) => {
        let guidanceItem: GuidanceImagesDTO = <GuidanceImagesDTO>{};
        if (typeof(item) === 'string') {
          guidanceItem = this.guidanceDataDetail.guidanceImages.find((imageObject: GuidanceImagesDTO) => imageObject.image === item) as GuidanceImagesDTO;
        }
        return typeof(item) === 'string' ? {
          uniqueId: guidanceItem.uniqueId,
          id: guidanceItem.id,
          guidanceid: this.guidanceDataDetail.id,
          image: item
        } : {
          guidanceid: this.guidanceDataDetail.id,
          image: this.images[idx]
        };
      })
    };
    this.guidanceService
      .updateGuidanceData(this.guidanceUniqueId, object)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Update data successfully', 'success');
            this.router.navigate(['/manage-guidance']);
          },
          error: (_) => {
            this.isLoading = false;
            this.messageUtil.swalMessage('Create data failed', 'error');
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe()
  }

  closeCreateGuidance(): void {
    this.location.back();
  }

  // get image(): FormArray {
  //   return this.guidanceForm.get('image') as FormArray;
  // }

  getGuidanceDataById(id: string): void {
    this.isLoading = true;
    
    this.guidanceService
      .getGuidanceDataById(id)
      .pipe(
        tap({
          next: (val: ObjectDetailDTO<GuidanceDTO>) => {
            this.isLoading = false;

            const object = val.data.item as GuidanceDTO;
            this.guidanceDataDetail = object;

            this.guidanceForm.patchValue({
              title: object.title
            });
            const image =  this.guidanceForm.controls['image'] as FormArray;
            object.guidanceImages.map((item: GuidanceImagesDTO) => {
              const value = new FormControl(item.image);
              image.push(value);
            });

            this.childEditorCustom.fileArray = this.guidanceForm.value.image;
          },
          error: (_) => {
            this.isLoading = false;
            this.messageUtil.swalMessage('Create data failed', 'error');
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe()
  }
}
