import {AfterViewInit, Component, OnInit, ViewChild} from '@angular/core';
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {PopupComponent} from "../../../shared/components/popup/popup.component";

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements OnInit, AfterViewInit {

  constructor(private modalService: NgbModal) { }

  ngOnInit(): void {
  }
  // ngAfterViewInit() {
  //   const modalRef = this.modalService.open(PopupComponent);
  //   modalRef.componentInstance.data = 'About component';
  //
  //   // this.modalService.open(this.popup, {})
  // }
  @ViewChild(PopupComponent)
  private popupComponent!: PopupComponent;
  ngAfterViewInit() {
    this.popupComponent.open();
  }
}
