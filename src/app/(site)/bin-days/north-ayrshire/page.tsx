import { permanentRedirect } from "next/navigation";
import { binPage } from "@/lib/binSchedule";

export default async function PreviousBinLink({searchParams}:{searchParams:Promise<{street?:string}>}){
 const {street}=await searchParams;
 permanentRedirect(binPage+(street&&/^\d{1,8}$/.test(street)?"?street="+street:""));
}
