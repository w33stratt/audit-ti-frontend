import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'joinArrayItem'
})
export class JoinArrayItemPipe implements PipeTransform {

  transform(value: Array<string>): string {
    return value?.map((item: string) => item).join(', ');
  }
}
