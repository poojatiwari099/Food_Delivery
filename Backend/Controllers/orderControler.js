import orderModel from "../models/orderModels.js";
import userModel from "../models/userModels.js";
import foodModel from "../models/foodModels.js";
import Stripe from "stripe";
import notificationModel from "../models/notificationModel.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// placing user order for frontend

const placeOrder = async (req, res) => {
  const frontend_url = process.env.FRONTEND_URL;

  try {
    const newOrder = new orderModel({
      userId: req.user.id,
      items: req.body.items,
      amount: req.body.amount,
      address: req.body.address,
      status: "Food Processing",
      payment: false,
    });

    await newOrder.save();

    // Create and save real-time notification
    try {
      const notification = new notificationModel({
        title: "New Order Received",
        message: `Order for ₹${req.body.amount} has been successfully placed by a customer.`,
        orderId: newOrder._id,
        isRead: false
      });
      await notification.save();

      const io = req.app.get("io");
      if (io) {
        io.emit("new-order-notification", notification);
      }
    } catch (err) {
      console.error("Error creating placeOrder notification:", err);
    }

    await userModel.findByIdAndUpdate(req.user.id, { cartData: {} });

    const line_items = req.body.items.map((item) => ({
      price_data: {
        currency: "inr",
        product_data: { name: item.name },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    line_items.push({
      price_data: {
        currency: "inr",
        product_data: { name: "Delivery Charges" },
        unit_amount: 2 * 100,
      },
      quantity: 1,
    });

    const session = await stripe.checkout.sessions.create({
      line_items,
      mode: "payment",
      success_url: `${frontend_url}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${frontend_url}/verify?success=false&orderId=${newOrder._id}`,
    });

    res.send({ success: true, url: session.url });
  } catch (error) {
    console.log(error);
    res.send({ success: false, message: "Error in placing order" });
  }
};

const verifyPayment = async (req, res) => {
  const { orderId, success } = req.body;
  try {
    if (success === "true") {
      await orderModel.findByIdAndUpdate(orderId, { payment: true });
      res.send({
        success: true,
        message: "Payment successful and order confirmed",
      });
    } else {
      await orderModel.findByIdAndDelete(orderId);
      res.send({
        success: false,
        message: "Payment failed and order cancelled",
      });
    }
  } catch (error) {
    console.log(error);
    res.send({ success: false, message: "Error in verifying payment" });
  }
};

//user orders for frontend

const userOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({ userId: req.user.id });
    res.send({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.send({ success: false, message: "Error in fetching orders" });
  }
};

//listing orders for admin panel

const listOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({});
    res.send({ success: true, data: orders });
  } catch (error) {
    console.log(error);
    res.send({ success: false, message: "Error in fetching orders" });
  }
};

// api for updating order status for admin panel
const updateOrderStatus = async (req, res) => {
  try {
    await orderModel.findByIdAndUpdate(req.body.orderId, {
      status: req.body.status,
    });
    res.send({ success: true, message: "Order status updated successfully" });
  } catch (error) {
    console.log(error);
    res.send({ success: false, message: "Error in updating order status" });
  }
};


const getDashboardStats = async (req, res) => {
  try {
    const orders = await orderModel.find({});
    const foods = await foodModel.find({});
    const users = await userModel.find({});

    const totalRevenue = orders.reduce((total, order) => {
      if (order.payment && order.status !== "Cancelled") {
        return total + order.amount;
      }
      return total;
    }, 0);

    const totalOrders = orders.length;
    const totalFoodItems = foods.length;
    const totalUsers = users.length;

    // Status breakdown
    const statusBreakdown = {
      processing: orders.filter(o => o.status === "Food Processing").length,
      outForDelivery: orders.filter(o => o.status === "Out for delivery" || o.status === "Out for Delivery").length,
      delivered: orders.filter(o => o.status === "Delivered").length,
      cancelled: orders.filter(o => o.status === "Cancelled").length
    };

    // Recent 5 orders
    const recentOrders = await orderModel.find({}).sort({ date: -1 }).limit(5);

    res.send({
      success: true,
      stats: {
        totalRevenue,
        totalOrders,
        totalFoodItems,
        totalUsers,
        statusBreakdown,
        recentOrders
      }
    });
  } catch (error) {
    console.log(error);
    res.send({ success: false, message: "Error in fetching dashboard stats" });
  }
};

const cancelOrder = async (req, res) => {
  try {
    const { orderId } = req.body;
    const order = await orderModel.findById(orderId);

    if (!order) {
      return res.send({ success: false, message: "Order not found" });
    }

    if (order.userId !== req.user.id) {
      return res.send({ success: false, message: "Unauthorized to cancel this order" });
    }

    if (order.status.trim() !== "Food Processing") {
      return res.send({ success: false, message: "Order cannot be cancelled at this stage" });
    }

    await orderModel.findByIdAndUpdate(orderId, { status: "Cancelled" });
    res.send({ success: true, message: "Order cancelled successfully" });
  } catch (error) {
    console.log(error);
    res.send({ success: false, message: "Error in cancelling order" });
  }
};

export { placeOrder, verifyPayment, userOrders, listOrders, updateOrderStatus, getDashboardStats, cancelOrder };
