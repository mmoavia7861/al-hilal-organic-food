import {getStoreSettings} from "@/lib/db"; import CartClient from "./client";
export const dynamic="force-dynamic"; export const metadata={title:"Cart"};
export default function Cart(){return <CartClient settings={getStoreSettings()}/>;}
