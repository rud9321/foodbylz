import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard/dashboard.component';
import { OrdersComponent } from './orders/orders.component';
import { AgGridAngular } from 'ag-grid-angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PopupCrudComponent } from 'popup-crud';
import { PopupmodelComponent } from '../popupmodel/popupmodel.component';
import { OrdersgraphsComponent } from './ordersgraphs/ordersgraphs.component';
import { DisplayOrdersInBoxComponent } from './display-orders-in-box/display-orders-in-box.component';
import { DisplayOrdersListComponent } from './display-orders-list/display-orders-list.component';
import { OrderDiplayInPopUpComponent } from './order-diplay-in-pop-up/order-diplay-in-pop-up.component';
import { GridTableModule } from '../core/shared/dynamicTable/gird-table/gridtable.module';

@NgModule({
  declarations: [
      OrdersComponent,
      DashboardComponent,
      OrdersgraphsComponent,
      DisplayOrdersInBoxComponent,
      DisplayOrdersListComponent,
      OrderDiplayInPopUpComponent,],
  imports: [
    CommonModule, AgGridAngular, ReactiveFormsModule,
        FormsModule,PopupmodelComponent,
        PopupCrudComponent,GridTableModule
  ],
  exports:[
      OrdersComponent,
      DashboardComponent,]
})
export class DashboardModule { }
