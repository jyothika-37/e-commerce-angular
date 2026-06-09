import { ChangeDetectorRef, Component } from '@angular/core';
import { Card } from '../../ui/card/card';
import { Api } from '../../api';

@Component({
  selector: 'app-products',
  imports: [Card],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  products: any;
  constructor(private api:Api,private cdr:ChangeDetectorRef){}

  ngOnInit() {
    this.api.getCallProducts().subscribe((res: any)=>{
      this.products = res;
      this.cdr.detectChanges()
   })
  }


}
