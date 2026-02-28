import {
  ProductCategory,
  Quantitytype,
  subQuantityType,
  Products,
  ProductPrice,
  Tax,
  Customers,
  Floor,
  IDine,
  IChair,
  InventoryMainFood,
  InventoryFoodQuantityType,
  InventoryFoodwithProduct,
  GoodscollectionMergename
} from '../Model/crud.model';

// Dummy data for local development / testing.
// Adjust values as needed to match your backend validations.

export const SEED_CATEGORIES: ProductCategory[] = [
  {
    _id: '' as any,
    name: 'Pizza',
    categorydesc: 'All pizza items',
    createdAt: new Date().toISOString()
  },
  {
    _id: '' as any,
    name: 'Drinks',
    categorydesc: 'Cold and hot beverages',
    createdAt: new Date().toISOString()
  },
  {
    _id: '' as any,
    name: 'Desserts',
    categorydesc: 'Ice creams and sweets',
    createdAt: new Date().toISOString()
  }
];

export const SEED_QUANTITY_TYPES: Quantitytype[] = [
  { _id: '' as any, name: 'Piece', Desc: 'Single item' },
  { _id: '' as any, name: 'Plate', Desc: 'One plate serving' },
  { _id: '' as any, name: 'Bottle', Desc: 'Bottled drink' }
];

export const SEED_SUB_QUANTITY_TYPES: subQuantityType[] = [
  { _id: '' as any, name: 'Regular', description: 'Regular size', selectQtypeID: '' },
  { _id: '' as any, name: 'Large', description: 'Large size', selectQtypeID: '' }
];

export const SEED_PRODUCTS: Products[] = [
  {
    _id: '' as any,
    name: 'Margherita Pizza',
    Productdesc: 'Classic cheese pizza',
    selectcategoryID: '',
    selectQtypeID: '',
    selectSubQuantityTypeID: '',
    availablity: true,
    veg_nonveg: true,
    Status: true,
    employee_id: 'seed'
  },
  {
    _id: '' as any,
    name: 'Coke 500ml',
    Productdesc: 'Chilled soft drink',
    selectcategoryID: '',
    selectQtypeID: '',
    selectSubQuantityTypeID: '',
    availablity: true,
    veg_nonveg: true,
    Status: true,
    employee_id: 'seed'
  }
];

export const SEED_PRODUCT_PRICES: ProductPrice[] = [
  {
    _id: '' as any,
    ProductPrice: 250,
    SelectProductId: '',
    selectcategoryID: '',
    selectQtypeID: '',
    selectSubQuantityTypeID: '',
    ShortCodeNumber: 101,
    ShortCodeString: 'PZ101',
    mostSelling: true,
    employee_id: 'seed'
  },
  {
    _id: '' as any,
    ProductPrice: 60,
    SelectProductId: '',
    selectcategoryID: '',
    selectQtypeID: '',
    selectSubQuantityTypeID: '',
    ShortCodeNumber: 201,
    ShortCodeString: 'CK201',
    mostSelling: false,
    employee_id: 'seed'
  }
];

export const SEED_TAXES: Tax[] = [
  { _id: '' as any, name: 'GST 5%', Description: 'Food GST', perscentRate: 5, Status: true },
  { _id: '' as any, name: 'Service Charge 10%', Description: 'Service charge', perscentRate: 10, Status: true }
];

export const SEED_CUSTOMERS: Customers[] = [
  {
    name: 'Walk-in Guest',
    MobileNo: '9999999999',
    DOB: '1990-01-01',
    type: 'Regular',
    tag: 'WALKIN',
    DueAmount: 0,
    Anniversary: '1990-01-01',
    Paymentstatus: 0,
    RecieptNumber: 0,
    employee_id: 'seed'
  }
];

export const SEED_FLOORS: Floor[] = [
  { _id: '' as any, name: 'Ground Floor', description: 'Main dining', status: true },
  { _id: '' as any, name: 'First Floor', description: 'AC dining', status: true }
];

export const SEED_DINES: IDine[] = [
  {
    _id: '' as any,
    name: 'Table 1',
    description: 'Near entrance',
    status: true,
    floor_id: '',
    employee_id: 'seed'
  },
  {
    _id: '' as any,
    name: 'Table 2',
    description: 'Corner table',
    status: true,
    floor_id: '',
    employee_id: 'seed'
  }
];

export const SEED_CHAIRS: IChair[] = [
  {
    _id: '' as any,
    name: 'T1-C1',
    description: 'Chair 1 for Table 1',
    status: true,
    table_id: '',
    chairorderstatus: 'empty'
  },
  {
    _id: '' as any,
    name: 'T1-C2',
    description: 'Chair 2 for Table 1',
    status: true,
    table_id: '',
    chairorderstatus: 'empty'
  }
];

export const SEED_INVENTORY_FOOD_QTYPES: InventoryFoodQuantityType[] = [
  { _id: '' as any, name: 'Kg', description: 'Kilogram' },
  { _id: '' as any, name: 'Litre', description: 'Liquid litre' }
];

export const SEED_INVENTORY_MAIN_FOOD: InventoryMainFood[] = [
  {
    _id: '' as any,
    name: 'Mozzarella Cheese',
    description: 'Cheese for pizzas',
    quantitytypeID: '',
    quantitytypename: 'Kg',
    quantitytypevalue: 10,
    employee_id: 'seed'
  },
  {
    _id: '' as any,
    name: 'Coke Crate',
    description: 'Crate of Coke bottles',
    quantitytypeID: '',
    quantitytypename: 'Bottle',
    quantitytypevalue: 24,
    employee_id: 'seed'
  }
];

export const SEED_INVENTORY_FOOD_WITH_PRODUCT: InventoryFoodwithProduct[] = [
  {
    ProductId: '',
    ProductPrcieId: '',
    ProductName: 'Margherita Pizza',
    SubQuantityTypeID: '',
    SubQuantityTypeName: 'Regular',
    goodscollections: [
      {
        IventoryFoodMainId: '',
        Name: 'Mozzarella Cheese',
        quantiyval: 0.2
      } as GoodscollectionMergename
    ]
  }
];

