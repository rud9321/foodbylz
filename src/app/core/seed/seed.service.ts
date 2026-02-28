import { Injectable } from '@angular/core';
import { forkJoin, lastValueFrom } from 'rxjs';
import { CategoryService } from '../Services/category.service';
import { QuantitytypeService } from '../Services/quantitytype.service';
import { subQuantityTypeService } from '../Services/subQuantityType.service';
import { ProductService } from '../Services/product.service';
import { ProductPriceService } from '../Services/productprice.service';
import { TaxService } from '../Services/tax.service';
import { CustomresService } from '../Services/customers.service';
import { FloorService } from '../Services/floor.service';
import { DineService } from '../Services/dine.service';
import { ChairService } from '../Services/chair.service';
import { InventoryMFoodQuantityTypeService } from '../Services/inventoryFoodQuantityType.service';
import { InventoryMainFoodService } from '../Services/inventoryMainFood.service';
import { InventoryMainFoodwithProductService } from '../Services/inventoryFoodWithProduct.service';
import {
  SEED_CATEGORIES,
  SEED_QUANTITY_TYPES,
  SEED_SUB_QUANTITY_TYPES,
  SEED_PRODUCTS,
  SEED_PRODUCT_PRICES,
  SEED_TAXES,
  SEED_CUSTOMERS,
  SEED_FLOORS,
  SEED_DINES,
  SEED_CHAIRS,
  SEED_INVENTORY_FOOD_QTYPES,
  SEED_INVENTORY_MAIN_FOOD,
  SEED_INVENTORY_FOOD_WITH_PRODUCT
} from './seed-data';

@Injectable({
  providedIn: 'root'
})
export class SeedService {
  constructor(
    private categoryService: CategoryService,
    private quantitytypeService: QuantitytypeService,
    private subQuantityTypeService: subQuantityTypeService,
    private productService: ProductService,
    private productPriceService: ProductPriceService,
    private taxService: TaxService,
    private customersService: CustomresService,
    private floorService: FloorService,
    private dineService: DineService,
    private chairService: ChairService,
    private inventoryFoodQTypeService: InventoryMFoodQuantityTypeService,
    private inventoryMainFoodService: InventoryMainFoodService,
    private inventoryFoodWithProductService: InventoryMainFoodwithProductService
  ) {}

  /**
   * Run all seed steps (categories, products, etc.).
   * Extend this method over time to call other services.
   */
  async runAll(): Promise<void> {
    const getFirstId = (resp: any): string | undefined => {
      if (Array.isArray(resp) && resp.length && (resp[0] as any)._id) {
        return (resp[0] as any)._id;
      }
      if (resp && Array.isArray(resp.data) && resp.data.length && (resp.data[0] as any)._id) {
        return (resp.data[0] as any)._id;
      }
      return undefined;
    };
    // Phase 1: seed entities that don't depend on IDs from others
    const phase1Ops = [];

    // Categories
    phase1Ops.push(
      ...SEED_CATEGORIES.map(({ _id, ...rest }) =>
        this.categoryService.add(rest as any)
      )
    );

    // Quantity types
    phase1Ops.push(
      ...SEED_QUANTITY_TYPES.map(({ _id, ...rest }) =>
        this.quantitytypeService.add(rest as any)
      )
    );

    // Taxes
    phase1Ops.push(
      ...SEED_TAXES.map(({ _id, ...rest }) =>
        this.taxService.add(rest as any)
      )
    );

    // Customers
    phase1Ops.push(
      ...SEED_CUSTOMERS.map((c) =>
        this.customersService.add(c as any)
      )
    );

    // Floors
    phase1Ops.push(
      ...SEED_FLOORS.map(({ _id, ...rest }) =>
        this.floorService.add(rest as any)
      )
    );

    // Chairs
    phase1Ops.push(
      ...SEED_CHAIRS.map(({ _id, ...rest }) =>
        this.chairService.add(rest as any)
      )
    );

    // Inventory quantity types
    phase1Ops.push(
      ...SEED_INVENTORY_FOOD_QTYPES.map(({ _id, ...rest }) =>
        this.inventoryFoodQTypeService.add(rest as any)
      )
    );

    // Inventory main food items
    phase1Ops.push(
      ...SEED_INVENTORY_MAIN_FOOD.map(({ _id, ...rest }) =>
        this.inventoryMainFoodService.add(rest as any)
      )
    );

    if (phase1Ops.length) {
      await lastValueFrom(forkJoin(phase1Ops));
    }

    // After floors exist, create dine tables with a valid floor_id
    const floors = await lastValueFrom(this.floorService.get());
    const firstFloorId = getFirstId(floors);

    if (firstFloorId) {
      const dineOps = SEED_DINES.map(({ _id, ...rest }) =>
        this.dineService.add({ ...rest, floor_id: firstFloorId } as any)
      );
      if (dineOps.length) {
        await lastValueFrom(forkJoin(dineOps));
      }
    }

    // Phase 2: seed sub-quantity types now that quantity type IDs exist
    const quantityTypes = await lastValueFrom(this.quantitytypeService.get());
    const firstQTypeId = getFirstId(quantityTypes);

    if (firstQTypeId) {
      const subQOps = SEED_SUB_QUANTITY_TYPES.map(({ name, description }) =>
        this.subQuantityTypeService.add({
          name,
          description,
          selectQtypeID: firstQTypeId
        } as any)
      );
      if (subQOps.length) {
        await lastValueFrom(forkJoin(subQOps));
      }
    }

    // Phase 3: products, prices and inventory-product links
    const categories = await lastValueFrom(this.categoryService.get());
    const allQTypes = await lastValueFrom(this.quantitytypeService.get());
    const allSubQTypes = await lastValueFrom(this.subQuantityTypeService.get());

    const firstCategoryId = getFirstId(categories);
    const firstQTypeIdPhase3 = getFirstId(allQTypes);
    const firstSubQTypeId = getFirstId(allSubQTypes);

    const phase3Ops = [];

    if (firstCategoryId && firstQTypeIdPhase3 && firstSubQTypeId) {
      // Products
      phase3Ops.push(
        ...SEED_PRODUCTS.map(({ _id, ...rest }) =>
          this.productService.post({
            ...rest,
            selectcategoryID: firstCategoryId,
            selectQtypeID: firstQTypeIdPhase3,
            selectSubQuantityTypeID: firstSubQTypeId
          } as any)
        )
      );

      // Product prices
      const firstProductList = await lastValueFrom(this.productService.get());
      const firstProductId = getFirstId(firstProductList);

      if (firstProductId) {
        phase3Ops.push(
          ...SEED_PRODUCT_PRICES.map(({ _id, ...rest }) =>
            this.productPriceService.post({
              ...rest,
              SelectProductId: firstProductId,
              selectcategoryID: firstCategoryId,
              selectQtypeID: firstQTypeId,
              selectSubQuantityTypeID: firstSubQTypeId
            } as any)
          )
        );
      }

      // Inventory food with product recipes
      const prices = await lastValueFrom(this.productPriceService.get());
      const firstPriceId = getFirstId(prices);

      const inventoryMain = await lastValueFrom(this.inventoryMainFoodService.get());
      const firstInventoryFoodId = getFirstId(inventoryMain);

      if (firstProductId && firstPriceId && firstInventoryFoodId) {
        phase3Ops.push(
          ...SEED_INVENTORY_FOOD_WITH_PRODUCT.map((item) =>
            this.inventoryFoodWithProductService.add({
              ...item,
              ProductId: firstProductId,
              ProductPrcieId: firstPriceId,
              SubQuantityTypeID: firstSubQTypeId,
              goodscollections: item.goodscollections.map(gc => ({
                ...gc,
                IventoryFoodMainId: firstInventoryFoodId
              }))
            } as any)
          )
        );
      }
    }

    if (phase3Ops.length) {
      await lastValueFrom(forkJoin(phase3Ops));
    }
  }
}

