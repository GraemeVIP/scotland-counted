import { localDate } from "../binSchedule.ts";

// Changes apply only to the named scheduled collections, never to every address.
const changes:Record<string,{title:string;detail:string;url:string;through:string}>={
  fife:{
    title:"Bins due on Friday 1 January",
    detail:"Put your bin out by 7am on Sunday 3 January instead. Recycling centres close on 1 and 2 January.",
    url:"https://www.fife.gov.uk/news/2026/christmas-and-new-year-closures-winter-202627",through:"2027-01-03",
  },
  highland:{
    title:"Friday 1 January collections move earlier",
    detail:"Crews will collect between 29 and 31 December. The exact day depends on the route.",
    url:"https://www.highland.gov.uk/festivebindays",through:"2027-01-01",
  },
  midlothian:{
    title:"Friday 1 January collections",
    detail:"Green bins and food caddies move to Sunday 3 January, by 6.30am. Keep blue bins and glass boxes for their next scheduled date.",
    url:"https://www.midlothian.gov.uk/festive-waste",through:"2027-01-03",
  },
  "dundee-city":{
    title:"Bins due on Friday 1 January",
    detail:"Grey moves to 5 January, blue to 6 January and burgundy to 7 January. Food waste has no replacement collection.",
    url:"https://www.dundeecity.gov.uk/service-area/neighbourhood-services/environment/festive-bin-collections-2026-27",through:"2027-01-07",
  },
  "south-ayrshire":{
    title:"Friday 1 January collections",
    detail:"Brown bins move to 31 December, general waste to 2 January and recycling to 3 January. Put food caddies out by 5.45am on 2 January. Follow any separate letter for your home.",
    url:"https://www.south-ayrshire.gov.uk/article/26037/",through:"2027-01-03",
  },
  "perth-and-kinross":{
    title:"Bins due on 1 and 2 January",
    detail:"Friday rounds move to 31 December in Western Edge, Muirton, Tulloch, Auld Bond, Bracken Brae, Bridgend, Corsie Hill and Invergowrie. Elsewhere they move to 3 January. Saturday rounds move to 4 January.",
    url:"https://www.pkc.gov.uk/festive-collections",through:"2027-01-04",
  },
};
export function collectionChange(slug:string,today=localDate()){
  const notice=changes[slug];
  return notice && today>="2026-12-20" && today<=notice.through ? notice : null;
}
