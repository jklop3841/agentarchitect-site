import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { cases } from "@/lib/business/catalog";
import styles from "../../business.module.css";
type Props={params:Promise<{id:string}>};
export function generateStaticParams(){return cases.map(c=>({id:c.id}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {id}=await params; const item=cases.find(x=>x.id===id); return item?{title:item.title+" — Business research candidate",description:item.deliverable,alternates:{canonical:"/business/cases/"+id}}:{};}
export default async function CasePage({params}:Props){const {id}=await params;const c=cases.find(x=>x.id===id);if(!c)notFound();return <><SiteHeader locale="en"/><main className={styles.page}><Link href="/business#cases">← Business casebook</Link><header className={styles.hero}><p className={styles.kicker}>E0 · RESEARCH CANDIDATE · {c.seedId}</p><h1>{c.title}</h1><p>{c.deliverable}</p></header><section className={styles.panel}><h2>Buyer and delivery</h2><p>Target buyer: {c.buyer}</p><p>Proposed deliverable: {c.deliverable}</p><p>Proposed test price: {c.testPriceCny===null?"Unknown":"CNY "+c.testPriceCny}</p><p>Revenue and orders: unknown. No market validation claimed.</p><p>Source: {c.source}</p>{c.researchLead&&<p><a href={c.researchLead}>Research lead (not proof of sales)</a></p>}</section><section className={styles.panel}><h2>Next validation step</h2><p>Identify three real public offers, verify applicable rules and licenses, record full costs, and request approval before a small test. Do not make claims of professional qualification, customer results or profit without evidence.</p><Link href={"/api/v1/business?id="+c.id}>Machine-readable case</Link></section></main></>}
