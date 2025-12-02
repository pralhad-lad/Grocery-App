//place order-COD api/order/cod
import Product from '../models/Product.js';
import Order from '../models/order.js';

export const placeOrderCOD = async (req,res)=>{
    try {
        const { userId, items, address} = req.body;
        if(!address || items.length === 0){
            return res.json({success: false, message: "invalid data"});
        }
        //calcuate amount using items
        let amount = await items.reduce(async (acc, item)=>{
            const product = await Product.findById(item.product);
            return (await acc) + product.offerPrice * item.quantity;
        }, 0)

        //Add tax charge (2%)
        amount += Math.floor(amount * 0.02)

        await Order.create({
            userId,
            items,
            amount,
            address,
            paymentType: "COD",
        });

        res.json({ success: true, message: "order placed successfully"})

    } catch (error) {

        return res.json({ success: false, message: error.message});
        
    }
}

//Get Orders by UserID api/order/user

export const getUserOrders = async (req,res)=>{
    try {
        const { userId } = req.body;
        const orders = await Order.find({
            userId,
            $or: [{paymentType: "COD"} ,{isPaid: true}]
        }).populate("items.product address").sort({createdAt: -1});
        res.json({ success: true, orders})

    } catch (error) {
        return res.json({ success: false, message: error.message});
    }
}

// All Order Data For Admin /api/order/seller
export const getAllOrders = async (req,res)=>{
    try {
       
        const orders = await Order.find({
            $or: [{paymentType: "COD"} ,{isPaid: true}]
        }).populate("items.product address").sort({createdAt: -1})
        res.json({ success: true, orders})

    } catch (error) {
        return res.json({ success: false, message: error.message});
    }
}
