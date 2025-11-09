enum DeliveryType {
    toHome = 'toHome',
    toPickUpPoint = 'toPickUpPoint',
}

interface IDelivery {
    date: Date;
}

interface IDeliveryToHome extends IDelivery {
    address: string;
}

interface IDeliveryToPickUpPoint extends IDelivery {
    shopId: number;
}

type DeliveryOptions = IDeliveryToHome | IDeliveryToPickUpPoint;

class Delivery {
    type: DeliveryType = DeliveryType.toPickUpPoint;
    params: DeliveryOptions = {
        date: new Date(),
        shopId: 0
    } as IDeliveryToPickUpPoint;

    constructor(type?: DeliveryType, params?: DeliveryOptions) {
        if(type) {
            this.type = type;
            if(this.type === DeliveryType.toHome) {
                if(params && 'address' in params) {
                    this.params = {date: params.date, address: params.address} as IDeliveryToHome;
                }
            } else if(type === DeliveryType.toPickUpPoint) {
                if(params && 'shopId' in params) {
                    this.params = {date: params.date, shopId: params.shopId} as IDeliveryToPickUpPoint;
                }
            }
        }
    }
}

class Product {
    id: number;
    name: string;
    price: number;

    constructor(id: number, name: string, price: number) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
}

class Cart {
    private products: Product[] = [];
    private delivery: Delivery = new Delivery();

    addProduct(product: Product) {
        this.products.push(product);
    }

    deleteProduct(id: number) {
        const index = this.products.findIndex(product => product.id === id);
        if(index > -1) {
            this.products.splice(index, 1);
        }
    }

    countProducts() {
        return this.products.length;
    }

    setDelivery(type?: DeliveryType, params?: DeliveryOptions) {
        this.delivery = new Delivery(type, params);
    }

    checkout() {
        if(!this.delivery) {
            console.log("No delivery found.");
        }
        if(!this.products.length) {
            console.log("No products in cart.")
        }
        if(this.delivery && this.products.length > 0) {
            console.log("Delivery and products selected");
        }
    }
}

const apple = new Product(1, 'Apple', 100);
const apple2 = new Product(2, 'Apple2', 100);
const apple3 = new Product(3, 'Apple3', 100);
const cart = new Cart();
cart.addProduct(apple);
cart.addProduct(apple2);
cart.addProduct(apple3);
cart.deleteProduct(1);
const countOfProducts = cart.countProducts();
cart.setDelivery(DeliveryType.toHome, {date: new Date('2030/10/10'), address: 'Berlin'});
cart.checkout();
console.log(`Products in cart: ${countOfProducts}`);
console.log(cart);