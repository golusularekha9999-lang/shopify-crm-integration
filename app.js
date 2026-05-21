
const express = require("express");
const axios = require("axios");

const app = express();

app.use(express.json());



const orders = [
    {
        id: 1,
        customerName: "Rekha Yadav",
        product: "iPhone 15",
        amount: 70000,
        status: "Order Placed"
    },
    {
        id: 2,
        customerName: "Rahul",
        product: "MacBook Air",
        amount: 95000,
        status: "Payment Pending"
    }
];




const leads = [
    {
        id: 1,
        name: "Suresh",
        interest: "iPhone"
    },
    {
        id: 2,
        name: "Anjali",
        interest: "MacBook"
    }
];



app.get("/", (req, res) => {
    res.send("Shopify CRM Integration Server Running 🚀");
});




app.get("/shopify-orders", (req, res) => {
    res.json({
        success: true,
        totalOrders: orders.length,
        orders: orders
    });
});




app.get("/leads", (req, res) => {
    res.json({
        success: true,
        totalLeads: leads.length,
        leads: leads
    });
});



app.get("/crm", (req, res) => {

    const receivedOrder = {
        customerName: req.query.customerName,
        product: req.query.product,
        amount: req.query.amount
    };

    res.json({
        success: true,
        message: "CRM received order successfully",
        receivedOrder: receivedOrder
    });

});




app.get("/send-order", async (req, res) => {

    const order = orders[0];

    try {

        const crmResponse = await axios.get(
            `http://127.0.0.1:3000/crm?customerName=${order.customerName}&product=${order.product}&amount=${order.amount}`
        );

        res.json({
            success: true,
            message: "Order sent from Shopify to CRM",
            shopifyOrder: order,
            crmResponse: crmResponse.data
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Failed to connect CRM",
            error: error.message
        });

    }

});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});

