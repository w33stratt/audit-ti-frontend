import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'programApprovalStatus'
})
export class ProgramApprovalStatusPipe implements PipeTransform {

  transform(status: string): string {
    if (status === 'WAITING_OF_TESTING') {
      return 'APPROVED';
    }

    return status;
  }

}
