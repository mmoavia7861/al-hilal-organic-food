import {getStoreSettings} from "@/lib/db"; import CartClient from "./client";
export const metadata={title:"Cart"};
export default function Cart(){return <CartClient settings={getStoreSettings()}/>;}
