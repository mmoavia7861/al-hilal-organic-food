import {getStoreSettings} from "@/lib/db"; import CheckoutClient from "./client";
export const dynamic="force-dynamic"; export const metadata={title:"Checkout — Cash on Delivery"};
export default function Checkout(){return <CheckoutClient settings={getStoreSettings()}/>;}
