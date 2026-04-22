const Stripe= require("stripe")
const stripeControl= new Stripe(process.env.STRIPEID)
module.exports=stripeControl