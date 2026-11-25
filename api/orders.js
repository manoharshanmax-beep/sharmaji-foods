// A Vercel draft is validated and priced before the customer opens WhatsApp.
import {parseOrder} from '../server/orders.js';
import {futureEvent} from '../public/model.js';
export default function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).end();
 if(!req.headers['content-type']?.startsWith('application/json'))return res.status(415).end();
 const order=parseOrder(req.body);
 if(!order||!futureEvent(order.date,order.time))return res.status(400).json({error:'invalid fields'});
 return res.status(200).json(order);
}
