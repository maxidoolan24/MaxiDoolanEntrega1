import fs from "fs";

export default class CartManager{
    constructor(path){
        this.path = path;
    }

    getCarts = async () =>{
        try {
            const data = await fs.promises.readFile(this.path,"utf-8");
            return JSON.parse(data)
        } catch (error) {
            await fs.promises.writeFile(this.path,"[]");
            return [];
        }
    }

    generateNewId = (carts) =>{
        if (carts.length === 0) return 1;

        const maxId = Math.max(...carts.map(c => c.id));
        return maxId + 1;
    }

    addCart = async () =>{
        try {
            const carts = await this.getCarts();

            const newCart = {
                id: this.generateNewId(carts),
                products: []
            }
            carts.push(newCart);

            await fs.promises.writeFile(
                this.path,
                JSON.stringify(carts,null,2)
                
            )

            return newCart;

        } catch (error) {
            throw error;
        }
    }

    getProductsInCartById = async (cid) =>{
        const carts = await this.getCarts();

        const cart = carts.find(c => c.id === cid);
        if(!cart) return null;

        return cart.products;

    };

    addProductInCart = async (cid, pid) =>{
        try {
            const carts = await this.getCarts();
            const cartIndex = carts.findIndex(c => c.id === cid)
            if(cartIndex === -1) return null 

            const productIndex = carts[cartIndex].products.findIndex(
                p => p.product === pid
            );
            if (productIndex === -1) {
                carts[cartIndex].products.push({
                    product: pid,
                    quantity: 1
                })
            }else{
                carts[cartIndex].products[productIndex].quantity += 1;
            }

            await fs.promises.writeFile(
                this.path,
                JSON.stringify(carts,null,2)
            )

            return carts[cartIndex]

           
        } catch (error) {
            throw error
        }
    }


}