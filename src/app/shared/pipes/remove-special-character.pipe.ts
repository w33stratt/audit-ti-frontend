import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'removeSpecialCharacter'
})
export class RemoveSpecialCharacterPipe implements PipeTransform {

  transform(value: string): unknown {
    return value?.replace(/[^a-zA-Z ]/g, " ");
  }

}
