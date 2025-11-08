const product = require("../models/Cart")
const Car = require("../models/Cars")
//const { getProductById } = require("./carsController")
// כל הסל
const getCart = async (req, res) => {
    const userId = req.user._id
    const cartProducts = await product.findOne({ userId })//.populate('items.productId')
    if (!cartProducts)
        return res.status(400).json({ message: 'cart not found' })
    // const arr = cartProducts.items.map(item => ({
    //     car: item.productId,   // פה כבר יש את אובייקט הרכב או null אם לא קיים
    //     quantity: item.quantity,
    //     productId: item.productId?._id || null
    // }))
    let arr = []
    for (let index = 0; index < cartProducts.items.length; index++) {
        let element = cartProducts.items[index];
        let car = await Car.findById(element.productId)
        arr.push({ car, quantity: element.quantity, productId: element.productId })
    }
    res.json(arr)
}

// הוספה לסל - גרסה מתוקנת
const addProduct = async (req, res) => {
    const userId = req.user._id
    const { productId } = req.body;
    if (!userId)
        return res.status(400).json({ message: 'All fields are required' });
    let cart = await product.findOne({ userId });
    if (!cart) {
        cart = await product.create({
            userId,
            items: [{ productId, quantity: 1 }]
        })
    }
    else {
        const itemIndex = cart.items.findIndex(
            item => item.productId.toString() === productId
        );

        if (itemIndex > -1) {
            cart.items[itemIndex].quantity += 1;
        } else {
            cart.items.push({ productId, quantity: 1 });
        }
    }

    const saveCart = await cart.save();
    return res.send(saveCart);
}

// מוצר אחד
const getProductById = async (req, res) => {
    const { userId } = req.params
    const { productId } = req.body;
    const cartProducts = await product.findOne({ userId });
    if (!cartProducts)
        return res.status(400).json({ message: 'cart not found' });
    const index = cartProducts.items.findIndex(item => item.productId.toString() === productId)
    const product = cartProducts.items[index]
    res.json(product);
}

// מחיקה - גרסה מתוקנת שמוחקת מוצר יחיד מתוך הסל
const deleteProduct = async (req, res) => {
    const  userId = req.user._id
    const { productId } = req.params;
    const cartProducts = await product.findOne({ userId }).exec();
    if (!cartProducts)
        return res.status(400).json({ message: 'cart not found' });
    const index = cartProducts.items.findIndex(item => item.productId.toString() === productId)
    if (cartProducts.items[index].quantity > 1) {
        cartProducts.items[index].quantity -= 1
        const result = await cartProducts.save()
        return res.json(result)
    }
    const result = cartProducts.items[index].deleteOne()
    await cartProducts.save()
    res.json(result)
}

module.exports = { addProduct, getCart, getProductById, deleteProduct }



















// const product=require("../models/Cart")

// //כל הסל
// const getCart = async (req, res) => {
//     try {
//         const products = await product.find()
//         res.json(products)
//     } catch (err) {
//         res.status(500).json({ message: "error" })

//     }
// }
// //הוספה לסל
// const addProduct = async (req, res) => {
//     const {userId,productId,quantity} = req.body
//     if (!userId||!productId)
//         return res.status(400).json({ message: 'all fields are required' })
//     try {
//         const duplicate = await product.find({ productId }).lean()
//         if (duplicate) {
//             duplicate.quantity+1
//             const duplicate2=await duplicate.save()
//             return
//         }
//         const newProduct = await product.create({userId,productId,quantity})
//         res.json(newProduct)
//     } catch (err) {
//         res.json({ message:'error'})
//     }
// }
// //מוצר אחד
// const  getProductById = async (req,res)=>{
//     const {productId}=req.params
//     const product= await product.findById(productId)
//     if (!product)
//         return res.status(400).json({ message: 'product not found' })
//     res.json(product)
// }


// //מחיקה
// const deleteProduct = async (req, res) => {
//     const { productId } = req.params
//     try {
//         const deletedCar = await product.findByIdAndDelete(productId)
//         if (!deletedCar)
//             return res.status(404).json({ message: 'product not found' })
//         res.json({ message: 'deleted' })
//     } catch (err) {
//         res.status(500).json({ message: 'error' })
//     }
// }