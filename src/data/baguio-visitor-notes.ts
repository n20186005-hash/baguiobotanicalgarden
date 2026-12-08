import notes from './baguio-visitor-notes.json';

type Pair = readonly string[];
interface PlaceNotes { focus: Pair; steps: Pair[]; faq?: Pair[] }
export const visitorNotes: Partial<Record<string, PlaceNotes>> = notes;

const stay = {
  east: ['Stay around Leonard Wood Road or Outlook Drive if several eastern stops are on your itinerary. Pick a central hotel if you want to end the day near the market.', 'Humanap ng tuluyan sa Leonard Wood Road o Outlook Drive kung marami kang pupuntahan sa silangan. Pumili sa sentro kung nais mong magtapos malapit sa pamilihan.'],
  center: ['Stay near Session Road or Burnham Park for a cluster of downtown stops. Check the slope between your lodging and the nearest main road if travelling with luggage.', 'Humanap ng tuluyan malapit sa Session Road o Burnham Park para sa magkakalapit na pasyalan sa sentro. Tingnan ang tarik ng daan mula sa tuluyan hanggang sa pangunahing kalsada kung may dalang maleta.'],
  west: ['Choose a room near central Baguio if you plan to combine western hillside stops by taxi. Check whether the property has a level pickup point.', 'Pumili ng tuluyan sa sentro ng Baguio kung pagsasamahin ang mga hintuan sa kanlurang dalisdis gamit ang taksi. Alamin kung may patag na lugar na maaaring pagsunduan.'],
  south: ['Stay around Camp John Hay for an early pine-forest walk or use central Baguio as a base if most stops are downtown.', 'Humanap ng tuluyan malapit sa Camp John Hay para sa maagang lakad sa kakahuyan o sa sentro ng Baguio kung naroon ang karamihan sa mga hintuan.'],
  province: ['Stay in La Trinidad for an early Betag or Tawang departure. For an Asin Road visit from Baguio, arrange a round-trip ride before leaving your lodging.', 'Humanap ng tuluyan sa La Trinidad para makaalis nang maaga patungong Betag o Tawang. Kung manggagaling sa Baguio patungong Asin Road, ayusin ang balikan bago umalis sa tuluyan.'],
} as const;
export const stayAdvice = stay;

const categories = {
  public: ['wright-park','panagbenga-park','burnham-park','session-road','colors-of-stobosa','lions-head'],
  worship: ['pink-sisters-convent','baguio-cathedral','lourdes-grotto','bell-church'],
  market: ['baguio-public-market','baguio-night-market','good-shepherd-convent','easter-weaving-room','ili-likha','oh-my-gulay'],
  events: ['teachers-camp','baguio-convention-center','the-mansion','slu-museum'],
  nature: ['john-hay-yellow-trail','bamboo-sanctuary','mount-yangbew','mount-kalugong','mirador-heritage-park','maryknoll-sanctuary','la-trinidad-strawberry-farm'],
};
const opening = {
  public: ['Plan the outdoor stop in daylight and use the signed public approach.', 'Planuhin ang pamamasyal sa liwanag ng araw at gamitin ang pampublikong daang may karatula.'],
  worship: ['Plan around the posted worship schedule and follow instructions at the public entrance.', 'Iayon ang pagbisita sa nakapaskil na iskedyul ng pagsamba at sundin ang tagubilin sa pampublikong pasukan.'],
  market: ['Opening depends on the individual shop or stall. Plan your visit around the sellers you want to see.', 'Depende sa tindahan o puwesto ang oras ng pagbubukas. Iayon ang pagbisita sa mga tindero na nais mong puntahan.'],
  events: ['Use the event, reservation or visitor schedule for admission to the grounds.', 'Sundin ang iskedyul ng kaganapan, reserbasyon o pagbisita para makapasok sa bakuran.'],
  nature: ['Start in daylight and check the entrance notice for the day’s access before setting out on the paths.', 'Magsimula sa liwanag ng araw at tingnan sa pasukan ang abiso sa pagdaan bago lumakad.'],
  ticket: ['Check the site’s visitor schedule before travelling and look for last-entry information at the entrance.', 'Tingnan ang iskedyul ng pagbisita bago bumiyahe at hanapin sa pasukan ang oras ng huling pagpasok.'],
} as const;
const fees = {
  public: ['Budget separately for any optional rentals or activities. Ask the operator about prices before joining.', 'Maglaan ng hiwalay na badyet para sa pag-upa o gustong aktibidad. Itanong ang presyo bago sumali.'],
  worship: ['Use the public approach and follow the notices for visitors or donations at the entrance.', 'Gamitin ang pampublikong daanan at sundin ang mga paskil para sa bisita o donasyon sa pasukan.'],
  market: ['Set your budget by the purchase or meal you choose. Check the price at the stall or counter before ordering.', 'Iayon ang badyet sa bibilhin o kakainin. Alamin ang presyo sa puwesto bago umorder.'],
  events: ['Use the reservation or event instructions for entry terms and any charges.', 'Tingnan ang tagubilin sa reserbasyon o kaganapan para sa patakaran sa pagpasok at anumang bayad.'],
  nature: ['Check the fee posted at the gate before starting. Ask separately about optional activities or services.', 'Tingnan ang bayad sa tarangkahan bago magsimula. Itanong nang hiwalay ang presyo ng ibang aktibidad o serbisyo.'],
  ticket: ['Check the posted admission and ask which areas or activities the ticket covers before paying.', 'Tingnan ang nakapaskil na presyo at itanong kung aling bahagi o aktibidad ang saklaw ng tiket bago magbayad.'],
} as const;
const siteRules = {
  public: ['Use marked crossings or legal roadside stops and keep through routes clear.', 'Gamitin ang mga markadong tawiran o pinapayagang hintuan at panatilihing maluwag ang daanan.'],
  worship: ['Keep voices low and leave the entrances clear during services.', 'Hinaan ang boses at panatilihing maluwag ang mga pasukan habang may pagsamba.'],
  market: ['Keep the aisles clear and agree on an easy-to-find meeting point before splitting up.', 'Huwag humarang sa mga pasilyo at magtakda ng madaling mahanap na tagpuan bago magkahiwalay.'],
  events: ['Follow the visitor entrance and check in before entering areas used for work, meetings or tours.', 'Dumaan sa pasukan ng mga bisita at magparehistro bago pumasok sa lugar ng trabaho, pagpupulong o paglilibot.'],
  nature: ['Stay on marked paths and use shoes that grip on wet ground.', 'Manatili sa itinakdang landas at magsuot ng sapatos na hindi madulas sa basang lupa.'],
  ticket: ['Follow the route marked by staff and check photo rules before entering a restricted or indoor area.', 'Sundan ang rutang itinakda ng kawani at alamin ang patakaran sa larawan bago pumasok sa loob o sa bahaging may limitasyon.'],
} as const;

const exact: Partial<Record<string, { hours?: Pair; fees?: Pair; link?: string }>> = {
  'baguio-museum': { hours: ['Tuesday–Sunday, 9:00 a.m.–5:00 p.m. Closed Mondays.', 'Martes–Linggo, 9:00 n.u.–5:00 n.h. Sarado tuwing Lunes.'], link: 'https://www.visitmuseums.ph/listings/baguio-museum-inc' },
  'the-mansion': { hours: ['Choose an available guided-tour slot online at least three working days ahead.', 'Pumili sa internet ng bakanteng oras para sa gabay na paglilibot nang hindi bababa sa tatlong araw ng trabaho bago pumunta.'] },
  'baguio-night-market': { hours: ['Evening visit. Go after the Harrison Road stalls have set up for the night.', 'Bumisita sa gabi kapag nakahanay na ang mga puwesto sa Harrison Road.'] },
  'la-trinidad-strawberry-farm': { fees: ['The grower sets the price for your picking session. Agree on the rate and weighing point before entering a plot.', 'Ang magsasaka ang nagtatakda ng presyo ng pamimitas. Magkasundo sa halaga at lugar ng pagtitimbang bago pumasok sa lote.'] },
};
export function visitPolicies(slug: string) {
  const category = (Object.entries(categories).find(([, slugs]) => slugs.includes(slug))?.[0] ?? 'ticket') as keyof typeof opening;
  return {
    hours: exact[slug]?.hours ?? opening[category],
    fees: exact[slug]?.fees ?? fees[category],
    link: exact[slug]?.link,
    tips: siteRules[category],
  };
}
