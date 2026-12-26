import { cache } from "react";
import { CouncilBinPage, binMetadata } from "@/components/bins/CouncilBinPage";
import { lookupBins } from "@/lib/binLookup";

type Props = {searchParams:Promise<{street?:string}>};
const streetResult=cache(async (id:string|undefined)=>id&&/^\d{1,8}$/.test(id)?lookupBins({street:Number(id)}):undefined);

export async function generateMetadata({searchParams}:Props){
  const {street}=await searchParams;
  const result=await streetResult(street);
  return binMetadata("north-ayrshire", result, Boolean(street));
}

export default async function BinDaysPage({searchParams}:Props) {
  const {street}=await searchParams;
  return <CouncilBinPage slug="north-ayrshire" initial={await streetResult(street)} />;
}
