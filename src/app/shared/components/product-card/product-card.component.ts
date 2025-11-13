import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild
} from '@angular/core';
import {TitleComponent} from "../title/title.component";
import {CartProductService} from "../../services/cart-product.service";
import {ProductType} from "../../../../types/product.type";


@Component({
  selector: 'product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css'],
  providers: [CartProductService]
})
// export class ProductComponent implements OnInit, OnChanges, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
export class ProductCardComponent {

  // @Input()
  // get product(): ProductType {return this._product};
  // set product(param: ProductType) {
  //   param.title = param.title.toUpperCase();
  //   this._product = param;
  // };
  //
  // private _product: ProductType;


  @Input() product: ProductType;
  @Output() addToCartEvent: EventEmitter<string> = new EventEmitter<string>();
  @ViewChild(TitleComponent)
  private titleComponent!: TitleComponent;

  @ViewChild('elem')
  private elem!: ElementRef;

  constructor(public cartProductService: CartProductService) {
    // this._product = {
    this.product = {
      id: 0,
      image: "",
      title: "",
      description: "",
      datetime: ""
    }

  }
 //  ngOnChanges(changes: SimpleChanges) {
 //    console.log('ngOnChanges', changes);
 //  }
 //  ngOnInit(): void {
 //    console.log('ngOnInit');
 //  }
 // ngDoCheck() {
 //    console.log('ngDoCheck');
 // }
 // ngAfterContentInit() {
 //    console.log('ngAfterContentInit');
 // }
 // ngAfterContentChecked() {
 //    console.log('ngAfterContentChecked');
 // }
 //
 //  ngAfterViewInit() {
 //    console.log('ngAfterViewInit', this.elem);
 //  }
 //  ngAfterViewChecked() {
 //    console.log('ngAfterViewChecked');
 //  }
 //  ngOnDestroy() {
 //    console.log('ngOnDestroy');
 //  }
 //  addProductToCart() {
 //    this.cartProductService.count++;
 //    // this.addToCartEvent.emit(title);
 //    // this.addToCartEvent.emit(this.titleComponent.toUpper());
 //    this.addToCartEvent.emit(this.titleComponent.title);
 //  }

}
