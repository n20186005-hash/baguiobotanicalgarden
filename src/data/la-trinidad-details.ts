type Translation = readonly [string, string];

interface GuideDetails {
  sections: readonly [Translation, Translation][];
  faq: readonly [Translation, Translation][];
  photo: { url: string; source: string; credit: string; caption: Translation };
}

export const laTrinidadDetails: Partial<Record<string, GuideDetails>> = {
  'la-trinidad-strawberry-farm': {
    sections: [
      [['How Betag became a strawberry stop', 'Paano nakilala ang taniman sa Betag'], ['Strawberry cultivation became part of La Trinidad’s highland farming economy in the early twentieth century. Today the roadside stalls and the narrow paths between individual plots show how selling, picking and cultivation share the same working landscape.', 'Naging bahagi ng pagsasaka sa kabundukan ng La Trinidad ang pagtatanim ng presa noong unang bahagi ng ika-20 siglo. Makikita sa mga puwesto sa tabi ng daan at makikitid na landas sa pagitan ng mga lote kung paano nagsasabay ang bentahan, pamimitas at pagtatanim.']],
      [['What to look for in the fields', 'Mga dapat pagmasdan sa taniman'], ['Compare the low beds and the paths left between them. The visitor stalls are a good first stop for finding a grower with ripe fruit. Once a grower directs you to a row, stay on the path and let farm workers pass with their crates.', 'Paghambingin ang mabababang tudling at ang mga landas sa pagitan. Sa mga puwesto para sa bisita unang maghanap ng magsasakang may hinog na bunga. Kapag itinuro na ang hanay, manatili sa landas at magbigay-daan sa mga manggagawang may dalang kaing.']],
      [['Timing, costs and onward travel', 'Oras, gastos at susunod na biyahe'], ['Allow 45–60 minutes for a morning stop. Ask the grower which plot is open for picking, how the fruit is priced and where to have it weighed. If you are continuing to Tawang, meet your driver back at the Betag stalls before leaving.', 'Maglaan ng 45–60 minuto para sa pagbisita sa umaga. Itanong sa magsasaka kung aling lote ang bukas sa pamimitas, paano binibilang ang presyo at saan titimbangin ang bunga. Kung tutuloy sa Tawang, tagpuin muli ang drayber sa mga puwesto sa Betag bago umalis.']],
    ],
    faq: [
      [['Can I buy strawberries without picking?', 'Maaari bang bumili ng presa nang hindi namimitas?'], ['Yes. Start at the visitor stalls and ask what is available that morning.', 'Oo. Dumaan sa mga puwesto para sa bisita at itanong kung ano ang paninda sa umagang iyon.']],
      [['Where should I meet my driver?', 'Saan ko dapat tagpuin ang drayber?'], ['Agree on a stall or street-side landmark at the Betag visitor entrance before walking into the fields.', 'Magkasundo muna sa isang puwesto o palatandaan sa pasukan sa Betag bago lumakad papasok sa taniman.']],
    ],
    photo: { url: '/nearby/la-trinidad-strawberry-farm-fields.webp', source: 'https://wanderingsoulscamper.com/2015/03/26/baguio-city-strawberry-farm/', credit: 'Wandering Soul Scamper', caption: ['Picking strawberries among the cultivated beds in La Trinidad', 'Pamimitas ng presa sa pagitan ng mga tudling sa La Trinidad'] },
  },
  'mount-yangbew': {
    sections: [
      [['From Mt. Jambo to Mount Yangbew', 'Mula Mt. Jambo hanggang Mount Yangbew'], ['La Trinidad’s municipal council adopted Yangbew as the name for the hill also known as Jambo. The hill’s open grassland and limestone outcrops are its landmarks. From the upper trail, watch the valley open up as the slope levels out near the ridge.', 'Pinagtibay ng konseho ng La Trinidad ang pangalang Yangbew para sa burol na kilala rin bilang Jambo. Palatandaan nito ang malawak na damuhan at nakausling batong-apog. Sa itaas na bahagi ng landas, pagmasdan ang paglitaw ng tanawin ng lambak habang lumuluwag ang akyatin malapit sa gulod.']],
      [['Trailhead, ridge and return', 'Pasukan ng landas, gulod at pagbaba'], ['Use the entrance on Ambiong–Lubas–Tawang Road and arrange the same point for your pickup. Allow roughly 90–120 minutes for an unhurried round trip, including stops. Follow the established uphill path to the grassy ridge and retrace your steps to the road.', 'Gamitin ang pasukan sa Ambiong–Lubas–Tawang Road at doon din magpasundo. Maglaan ng mga 90–120 minuto sa pag-akyat, pagbaba at mga paghinto. Sundan ang itinakdang landas paakyat sa madamong gulod at dumaan muli roon pababa sa kalsada.']],
      [['Before you start up', 'Bago magsimulang umakyat'], ['At the gate, read the posted access hours and environmental fee. Bring water and shoes that grip on wet ground. If cloud or rain makes the route hard to follow, turn back toward the trailhead.', 'Sa pasukan, basahin ang nakapaskil na oras ng pagpasok at bayaring pangkalikasan. Magdala ng tubig at magsuot ng sapatos na hindi madulas sa basang lupa. Kung mahirap sundan ang landas dahil sa ulap o ulan, bumalik sa pasukan.']],
    ],
    faq: [
      [['Can I finish the walk at the Kalugong gate?', 'Maaari bang magtapos ang lakad sa tarangkahan ng Kalugong?'], ['For this half-day itinerary, return to the Yangbew trailhead. Kalugong Cultural Village uses a separate road entrance via Barangay Cruz.', 'Para sa rutang ito, bumalik sa pasukan ng Yangbew. May hiwalay na pasukan sa kalsada ang Kalugong Cultural Village mula sa Barangay Cruz.']],
      [['What pin should I send to the driver?', 'Anong pin ang dapat kong ipadala sa drayber?'], ['Send Mt. Yangbew – Entrance, FJ22+RVC, on Ambiong–Lubas–Tawang Road.', 'Ipadala ang pin na Mt. Yangbew – Entrance, FJ22+RVC, sa Ambiong–Lubas–Tawang Road.']],
    ],
    photo: { url: '/nearby/mount-yangbew-summit.webp', source: 'https://www.cordilleransun.com/2016/03/hiking-destination-in-la-trinidad-gets.html', credit: 'The Cordilleran Sun', caption: ['Open grassland on Mount Yangbew above La Trinidad', 'Malawak na damuhan ng Mount Yangbew sa itaas ng La Trinidad'] },
  },
  'mount-kalugong': {
    sections: [
      [['The cultural village in Tayawan', 'Ang nayong pangkultura sa Tayawan'], ['The Pablo family developed the village to share local heritage on a wooded hillside. Look for the raised timber houses among the pines, then compare the sheltered grounds with the exposed limestone that overlooks the valley. The buildings and rock outcrops give the two parts of the walk distinct viewpoints.', 'Binuo ng pamilyang Pablo ang nayon sa makahoy na dalisdis upang maibahagi ang lokal na pamana. Hanapin ang mga nakataas na bahay na kahoy sa pagitan ng mga pino, saka ihambing ang malilim na bakuran sa lantad na batong-apog na tanaw ang lambak. Magkaiba ang tanawin mula sa mga gusali at sa mga nakausling bato.']],
      [['A short circuit through the pines', 'Maikling ikot sa pagitan ng mga pino'], ['Start at the Cultural Village gate and ask which paths are open. Walk through the pine-shaded grounds first, then look for a level spot with a view of the limestone. Allow around 60–90 minutes before meeting your ride back at the village gate.', 'Magsimula sa tarangkahan ng Cultural Village at itanong kung aling mga daanan ang bukas. Libutin muna ang bakurang lilim ng mga pino, saka humanap ng patag na lugar na tanaw ang batong-apog. Maglaan ng mga 60–90 minuto bago bumalik sa tarangkahan para sa sundo.']],
      [['Admission and footing', 'Pagpasok at pag-iingat sa paglakad'], ['Check admission and the closing time at the gate. Keep to open visitor paths, especially after rain. For a valley photo, use a level spot within the public visitor area and keep clear of exposed rock edges.', 'Alamin ang bayad at oras ng pagsasara sa tarangkahan. Manatili sa mga bukas na daanan ng bisita, lalo na pagkatapos umulan. Para sa larawan ng lambak, pumili ng patag na lugar na bukas sa bisita at lumayo sa mga gilid ng batong may bangin.']],
    ],
    faq: [
      [['Which Kalugong entrance should I give my driver?', 'Aling pasukan ng Kalugong ang dapat kong sabihin sa drayber?'], ['Ask for the Cultural Village gate via Kalugong Road from Barangay Cruz and use that gate as your return pickup point.', 'Sabihin na sa tarangkahan ng Cultural Village sa Kalugong Road mula sa Barangay Cruz. Doon din magpasundo.']],
      [['What can I see without walking onto the rocks?', 'Ano ang makikita ko nang hindi umaakyat sa mga bato?'], ['Walk among the pines and look for the timber houses and limestone from the visitor paths.', 'Maglakad sa pagitan ng mga pino at pagmasdan ang mga bahay na kahoy at batong-apog mula sa daanan ng mga bisita.']],
    ],
    photo: { url: '/nearby/mount-kalugong-pines.webp', source: 'https://commons.wikimedia.org/wiki/File:Mt.kalugongpark2.jpg', credit: 'Wikimedia Commons', caption: ['Pine-shaded visitor grounds at Mount Kalugong', 'Bakuran ng mga bisita sa lilim ng mga pino sa Mount Kalugong'] },
  },
};
