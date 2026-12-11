import {NextRequest,NextResponse} from 'next/server';
import {properties,Property} from '@/lib/properties';
import {normalizeListing} from '@/lib/realty';
import {fetch as proxyFetch,ProxyAgent} from 'undici';
const cached=new Map<string,{at:number;body:unknown}>();
const proxyUrl=process.env.HTTPS_PROXY||process.env.https_proxy;
const dispatcher=proxyUrl?new ProxyAgent(proxyUrl):undefined;
export async function GET(req:NextRequest){
const query=(req.nextUrl.searchParams.get('q')||'').trim().slice(0,200);
if(req.nextUrl.searchParams.get('live')==='true'&&query){
if(!process.env.REALTY_API_KEY)return NextResponse.json({properties:[],error:'Live search is awaiting its API key.',demo:false},{status:503});
try{const previous=cached.get(query.toLowerCase());if(previous&&Date.now()-previous.at<300000)return NextResponse.json(previous.body);const url=new URL('https://zillow.realtyapi.io/search/byaddress');url.searchParams.set('location',query);url.searchParams.set('listingStatus','For_Sale');
const options={headers:{'x-realtyapi-key':process.env.REALTY_API_KEY},signal:AbortSignal.timeout(45000)};const response=dispatcher?await proxyFetch(url,{...options,dispatcher}):await fetch(url,{...options,next:{revalidate:300}});
if(!response.ok)throw new Error('Provider unavailable');const data=await response.json();if(!Array.isArray(data.searchResults))throw new Error('Unexpected provider response');
const body={properties:data.searchResults.map((r:{property:unknown})=>normalizeListing(r.property as Record<string,unknown>)).filter((p:Property|null)=>p!==null).slice(0,48),demo:false,total:data.resultsCount?.totalMatchingCount};if(cached.size>=25)cached.delete(cached.keys().next().value!);cached.set(query.toLowerCase(),{at:Date.now(),body});return NextResponse.json(body);
}catch{return NextResponse.json({properties:[],error:'Live listings could not be loaded. Please try again or explore the demo collection.',demo:false},{status:502});}}
const q=query.toLowerCase();const matches=properties.filter(p=>!q||`${p.address} ${p.city} ${p.state} California ${p.zip} ${p.country} USA`.toLowerCase().includes(q));return NextResponse.json({properties:matches,demo:true});
}
