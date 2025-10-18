const express = require('express')
const cors = require('cors')
const app = express()
const dotenv = require('dotenv');
const nodemailer = require("nodemailer");
const port = process.env.PORT || 5000;
dotenv.config();

app.use(cors());
app.use(express.json());


const emailTransporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.ZAP_EMAIL,
        pass: process.env.ZAP_EMAIL_PASS,
    },
});


app.get('/send-payment-email', async (req, res) => {
    const paymentInfo = {
        transactionId: "aaaaaaaaa",
        user: "apurbaroy00011@gmail.com",
        parcelInfo: "send 20 kg mango"
    }

    const emailObj = {
        from: `"zap email sender"${process.env.ZAP_EMAIL}`,
        to: paymentInfo.user,
        subject: "zap parcel delivery payment confirmation",
        html: `
            <P> Thank you for your payment . we have recived your delivery payment</p>
            <br/>
            <br/>
            <h3>transcation id: ${paymentInfo.transactionId}<h3/>
            <br/>
            <br/>
            <h3>Payment info: ${paymentInfo.parcelInfo}<h3/>
        `

    }


    try {
        const emailInfo = await emailTransporter.sendMail(emailObj)
        console.log("email send", emailInfo.messageId)
        res.send({result: "success"})
    }
    catch(err){
        console.log("email send error")
        res.send({result: 'email filed'})
    }
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
