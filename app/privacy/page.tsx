import {intake} from '@/lib/portal'
export const dynamic='force-dynamic'
export default async function Privacy(){
 const settings=await intake()
 return <article className="mx-auto max-w-3xl px-6 py-16 space-y-6"><h1 className="text-4xl">Privacy at Mazowe College</h1><p className="whitespace-pre-line">{settings?.privacy||'The college is preparing its privacy notice. Please do not submit personal records until it is published.'}</p>{settings?.email&&<a href={'mailto:'+settings.email}>{settings.email}</a>}</article>
}
