import { Pipe, PipeTransform } from '@angular/core';
import { Iprod } from '../model/prodInterface';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(value: Iprod[], searchProduct: string, searchCategory: string): Iprod[] {

    if (!value) {
      return [];
    }

    return value.filter(prod => {
      return prod.productName.toLowerCase().includes((searchProduct || '').toLowerCase()) &&
        
      prod.category.toLowerCase().includes((searchCategory || '').toLowerCase());
    });

  }
}