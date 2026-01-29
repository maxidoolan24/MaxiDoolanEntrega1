 import fs from "fs";

export default class ProductManager {
    constructor(path) {
        this.path = path;
    }

    getProducts = async () => {
        try {
            const data = await fs.promises.readFile(this.path, "utf-8");
            return JSON.parse(data);
        } catch (error) {
            
            await fs.promises.writeFile(this.path, "[]");
            return [];
        }
    };


    generateNewId = (products) => {
        if (products.length === 0) return 1;

        const maxId = Math.max(...products.map(p => p.id));
        return maxId + 1;
    };


    addProduct = async ({
        title,
        description,
        code,
        price,
        stock,
        category,
        thumbnails = [],
        status = true
    }) => {
        try {
            const products = await this.getProducts();

            const exists = products.find(p => p.code === code);
            if (exists) {
                throw new Error("El código ya existe");
            }

            const newProduct = {
                id: this.generateNewId(products),
                title,
                description,
                code,
                price,
                stock,
                category,
                thumbnails,
                status
            };

            products.push(newProduct);

            await fs.promises.writeFile(
                this.path,
                JSON.stringify(products, null, 2)
            );

            return newProduct;
        } catch (error) {
            throw error;
        }
    };


    getProductById = async (id) => {
        const products = await this.getProducts();
        return products.find(p => p.id === id) || null;
    };


    updateProduct = async (id, updateFields) => {
        const products = await this.getProducts();

        const index = products.findIndex(p => p.id === id);
        if (index === -1) return null;

        products[index] = {
            ...products[index],
            ...updateFields,
            id: products[index].id 
        };

        await fs.promises.writeFile(
            this.path,
            JSON.stringify(products, null, 2)
        );

        return products[index];
    };


    deleteProduct = async (id) => {
        const products = await this.getProducts();

        const newProducts = products.filter(p => p.id !== id);
        if (products.length === newProducts.length) return false;

        await fs.promises.writeFile(
            this.path,
            JSON.stringify(newProducts, null, 2)
        );

        return true;
    };
}