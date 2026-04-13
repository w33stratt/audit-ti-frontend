import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject, takeUntil, tap } from 'rxjs';
import { ManageGuidanceService } from '../manage-guidance/services/manage-guidance.service';
import { GuidanceDTO, GuidanceImagesDTO } from '../manage-guidance/dtos/guidance.dto';
import { ObjectResultDTO } from 'src/app/core/dtos/object-result.dto';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { environment } from 'src/environments/environment.development';

@Component({
  selector: 'app-guidance',
  templateUrl: './guidance.component.html',
  styleUrls: ['./guidance.component.css']
})
export class GuidanceComponent implements OnInit, OnDestroy {

  private readonly unsubscribe$: Subject<void> = new Subject();

  mediaUrlV2: string = environment.mediaUrlV2;
  isLoading: boolean = false;
  guidanceData: Array<GuidanceDTO> = [];
  guidanceForm: FormGroup = <FormGroup>{};
  images: Array<string> = [];

  constructor(
    private readonly guidanceService: ManageGuidanceService,
    private readonly formBuilder: FormBuilder,
  ) { }

  ngOnInit(): void {
    this.createForm();
    this.initData();

    this.guidanceForm.controls['guidanceId'].valueChanges.subscribe((val: number) => {
      const guidanceSelected = this.guidanceData.find((item: GuidanceDTO) => item.id === val) as GuidanceDTO;
      this.images = guidanceSelected.guidanceImages.map((item: GuidanceImagesDTO) => item.image);
    });
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  initData(): void {
    this.getGuidanceData();
  }

  createForm(): void {
    this.guidanceForm = this.formBuilder.group({
      guidanceId: new FormControl<number | null>(null, [Validators.required]),
    });
  }

  getGuidanceData(): void {
    this.isLoading = true;
    this.guidanceService
      .getGuidanceData()
      .pipe(
        tap({
          next: (val: ObjectResultDTO<GuidanceDTO>) => {
            this.guidanceData = val.data.item;
            this.isLoading = false;
          },
          error: (_) => {
            this.isLoading = false;
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

}
