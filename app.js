import express from "express";
import ProductManager from "./ProductManager.js";
import CartManager from "./CartManager.js";

const app = express();
const port = 8080;

app.use(express.json());

const productManager = new ProductManager("./data/products.json");
const cartManager = new CartManager("./data/carts.json");


// parte Productos

app.get("/api/products", async (req,res) =>{
    try {
        const products = await productManager.getProducts();

        res.status(200).json({
            mensaje: "lista de productos",
            products
        })
    } catch (error) {
        res.status(500).json({
            mensaje:"error al traer productos",
            
        })
    }
} )  

app.get("/api/products/:pid", async (req,res)=>{
    try {
        const pid = Number(req.params.pid);
        const product = await productManager.getProductById(pid);

        if (!product) {
            return res.status(404).json({
                mensaje: `producto con id ${pid} no encontrado`
            })
        }

        res.status(200).json({product});

    } catch (error) {
       res.status(500).json({
        mensaje: " error al buscar el producto "
       }) ;
    }
})

app.post("/api/products", async (req,res) =>{
    try {
        const newProduct = await productManager.addProduct(req.body);

        res.status(201).json({
            mensaje: " producto agregado correctamente",
            product: newProduct
        })
    } catch (error) {
        res.status(404).json({
            mensaje:"error al crear un producto",
            error: error.mensaje
        })
    }
})

app.put("/api/products/:Pid", async (req,res) =>{
    try {
        const pid = Number(req.params.Pid);

        const updateProduct = await productManager.updateProduct(pid, req.body);
        if (!updateProduct) {
            return res.status(404).json({
                mensaje:`producto con ${pid} no encontrado `
            })
        }

        res.status(200).json({
            mensaje : "producto actualizado",
            producto: updateProduct
        })
    } catch (error) {
        res.status(404).json({
            mensaje : " error al actualizar el producto",
            error : error.mensaje
        })
    }
})

app.delete("/api/products/:pid", async (req,res) =>{
    try {
        const pid = Number(req.params.pid);
        const deleted = await productManager.deleteProduct(pid);

        if (!deleted) {
            return res.status(404).json({
                mensaje: `producto con ${pid} no encontrado`
            })
        }

        res.status(200).json({
            mensaje : " producto eliminado correctamente "
        })

    } catch (error) {
        res.status(500).json({
            mensaje:"error al eliminar producto",
            error: error.mensaje
        })
    }
})

// rutas carts

app.post("/api/carts", async (req,res) =>{
    try {
        const newCart = await cartManager.addCart();

        res.status(200).json({
            mensaje: " carrito creado",
            cart: newCart
        });
    } catch (error) {
        res.status(500).json({
            mensaje: " error al creac el carrito",
            error: error.mensaje
        })
    }
});

app.get("/api/carts/:cid", async (req,res) =>{
    try {
        const cid = Number(req.params.cid);
        const products = await cartManager.getProductsInCartById(cid);

        if (!products) {
            return res.status(404).json({
                mensaje: `carrito con id ${cid} no fue encontrado`
            })
        }
        res.status(200).json({
            mensaje: "productos del carrito",
            products
        })
    } catch (error) {
        res.status(404).json({
            mensaje: " error al obtener el carrito",
            error:error.mensaje
        })
    }
})

app.post("/api/carts/:cid/product/:pid", async (req,res) =>{
    try {
        const cid = Number(req.params.cid);
        const pid = Number(req.params.pid);

        const updateCart = await cartManager.addProductInCart(cid,pid);

        if (!updateCart) {
            return res.status(404).json({
                menasje : " carrito o el producto no fueron encontrados"
            })
        }

        res.status(200).json({
            mensaje : " producto agregado correctamente al carrito",
            cart:updateCart
        })
    } catch (error) {
        res.status(500).json({
            mensaje : "error al agragar el producto",
            error:error.menasje
        })
    }
})

app.listen(port, () =>{
    console.log(`servidor escuchando en puerto: ${port}`);
    
})