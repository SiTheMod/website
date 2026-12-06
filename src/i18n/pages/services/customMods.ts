// src/i18n/pages/services/customMods.ts
import type { Locale } from '../../config';

export interface CustomModsContent {
  meta: {
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
    serviceName: string;
    serviceDesc: string;
  };
  hero: {
    trustBadge: string;
    trustText: string;
    titleHtml: string;
    leadHtml: string;
  };
  benefits: {
    title: string;
    items: string[];
  };
  cards: {
    tag?: string;
    tagClass?: string;
    borderAccent?: boolean;
    featured?: boolean;
    title: string;
    desc: string;
    price: string;
  }[];
  ctaBtn: string;
  promo: {
    badge: string;
    title: string;
    subtitle: string;
    ctaText: string;
  };
}

const contentSv: CustomModsContent = {
  meta: {
    title: 'Custom Mods, Back Buttons & Smart Triggers Stockport | 1upcustomsandrepairs',
    description: 'Uppgradera din PS5 eller Xbox-kontroll i Stockport! Vi installerar bakåtknappar (back buttons/paddles), mouse-click smart triggers, custom shells och USB-C moddar för esport-övertag.',
    keywords: 'custom ps5 kontroll Stockport, back buttons dualsense, smart triggers clicky bumpers, gaming kontroll moddar, usb-c modd handkontroll, scuf modd Stockport, 1upcustomsandrepairs',
    ogTitle: 'Custom Mods & Esport Upgrades för Handkontroller i Stockport | 1upcustomsandrepairs',
    ogDescription: 'Få övertaget i FPS-spel med bakknappar och klickiga smart triggers på din DualSense eller Xbox-kontroll.',
    serviceName: 'Custom Mods, Back Buttons & Smart Triggers Handkontroller Stockport',
    serviceDesc: 'Bygg din drömkontroll i Stockport! Vi installerar remappbara back buttons/paddles, mouse-click smart triggers, custom skal och USB-C moddar på DualSense, Xbox och pro-kontroller.',
  },
  hero: {
    trustBadge: 'ESPORT & PRO-MODDAR',
    trustText: 'Skräddarsydd service i Stockport',
    titleHtml: 'Custom Mods, <span>Back Buttons</span> &amp; Smart Triggers',
    leadHtml: 'Vill du ha funktionerna från en dyr pro-kontroll (som DualSense Edge eller Scuf) på din vanliga handkontroll? Hos <strong>1upcustomsandrepairs i Stockport</strong> bygger och moddar vi din handkontroll efter dina önskemål! Vi installerar remappbara <strong>bakknappar (back buttons/paddles)</strong>, blixtsnabba <strong>mouse-click smart triggers</strong>, byter skal (shell swap) och utför <strong>USB-C moddar</strong> på retrokontroller.',
  },
  benefits: {
    title: 'Fördelar med Custom Mods & Pro-uppgraderingar:',
    items: [
      '✅ <strong>Taktiskt övertag i FPS:</strong> Med bakknappar kan du hoppa, ducka och ladda om utan att någonsin släppa tummarna från spakarna i Call of Duty, Fortnite och Apex.',
      '✅ <strong>Blixtsnabb avtryckar-respons:</strong> Smart triggers ersätter den långa analoga avtryckarvägen med ett instant musknappsklick (0.5 mm väg).',
      '✅ <strong>Spara pengar:</strong> Bygg om din befintliga DualSense för under halva priset av vad en ny pro-kontroll kostar.',
      '✅ <strong>Unik design:</strong> Välj mellan genomsynliga retro-skal, matta färger eller greppvänliga baksidor.',
      '✅ <strong>Kombinera med TMR:</strong> Slå ihop back buttons och TMR-stickor för den ultimata oförstörbara esport-kontrollen!',
    ],
  },
  cards: [
    {
      featured: true,
      title: 'Remappbara Back Buttons (Paddles)',
      desc: 'Installation av 2 eller 4 programmerbara bakknappar på PS5 DualSense eller Xbox Series-kontroll. Tilldela valfria knappar när som helst.',
      price: 'fr. £699',
    },
    {
      title: 'Smart Triggers & Bumpers (Clicky)',
      desc: 'Gör om L2/R2 och L1/R1 till blixtsnabba mikrobrytare med musknappskänsla för direkt skottrespons.',
      price: 'fr. £499',
    },
    {
      tag: '⚡ Modernisering',
      tagClass: 'service-tag new-tag',
      title: 'USB-C Laddportsmodd (PS4)',
      desc: 'Byt ut den ömtåliga gamla Micro-USB kontakten på din DualShock 4 mot modern och slitstark USB-C laddning.',
      price: '£299',
    },
    {
      title: 'Custom Shell Swap & USB-C Mod',
      desc: 'Byt ut skalet på din kontroll eller modda äldre kontroller (som GameCube eller PS2) med modern USB-C laddning eller lödfria mods.',
      price: 'Pris på förfrågan',
    },
    {
      tag: '🛠️ Montering & Delar',
      tagClass: 'service-tag bundle-tag',
      featured: true,
      borderAccent: true,
      title: 'Beställ delar från nätet så monterar vi!',
      desc: 'Vill du ha clicky button mods, paddles eller byta skal på din PS5, Xbox Series, PS4, Xbox One, PS1, PS2, PS3 eller Xbox 360? Beställ delarna från nätet så sköter vi monteringen. Är du osäker på vad som passar? Vi erbjuder kostnadsfri konsultation och guidning innan köp!',
      price: 'Konsultation ingår',
    },
  ],
  ctaBtn: 'DISKUTERA DIN CUSTOM MODD HÄR',
  promo: {
    badge: '✨ HANDBYGGDA PRO-KONTROLLER',
    title: 'Köp våra färdigmoddade handkontroller i butiken',
    subtitle: 'Vill du ha en unik kontroll med klickiga knappar, paddlar eller TMR direkt? Kolla in våra färdigbyggda esport- och pro-kontroller i butiken – noga testade med 6 månaders garanti!',
    ctaText: 'KÖP VÅRA MODIFIERADE KONTROLLER HÄR →',
  },
};

const contentEn: CustomModsContent = {
  meta: {
    title: 'Custom Controller Mods, Back Buttons & Smart Triggers Stockport | 1upcustomsandrepairs',
    description: 'Upgrade your PS5 or Xbox controller in Stockport! We install remappable back buttons/paddles, mouse-click smart triggers, custom shells, and USB-C conversions for competitive esports advantage.',
    keywords: 'custom ps5 controller malmo, back buttons dualsense, smart triggers clicky bumpers, gaming controller mods, usb-c mod controller, scuf mod malmo, 1upcustomsandrepairs',
    ogTitle: 'Custom Controller Mods & Esports Upgrades in Stockport | 1upcustomsandrepairs',
    ogDescription: 'Gain the competitive edge in FPS games with back buttons and clicky smart triggers on your DualSense or Xbox gamepad.',
    serviceName: 'Custom Mods, Back Buttons & Smart Triggers Controllers Stockport',
    serviceDesc: 'Build your dream gamepad in Stockport! We install remappable back buttons/paddles, mouse-click instant smart triggers, custom shells, and USB-C mods on DualSense, Xbox, and pro controllers.',
  },
  hero: {
    trustBadge: 'ESPORTS & PRO MODS',
    trustText: 'Customized service in Stockport',
    titleHtml: 'Custom Mods, <span>Back Buttons</span> &amp; Smart Triggers',
    leadHtml: 'Want the functionality of high-end pro gamepads (like the DualSense Edge or Scuf) on your favorite stock controller? At <strong>1upcustomsandrepairs in Stockport</strong>, we build and customize controllers to your exact specifications! We install programmable <strong>back buttons (paddles)</strong>, instant-actuation <strong>mouse-click smart triggers</strong>, perform full shell swaps, and engineer <strong>USB-C mods</strong> on legacy gamepads.',
  },
  benefits: {
    title: 'Benefits of Custom Controller Mods & Esports Upgrades:',
    items: [
      '✅ <strong>Tactical FPS advantage:</strong> Jump, slide, crouch, and reload with back buttons without lifting your thumbs from the sticks in Call of Duty, Fortnite, or Apex.',
      '✅ <strong>Hairpin trigger actuation:</strong> Smart triggers shorten the long analog trigger travel to an instantaneous 0.5 mm mouse-click response.',
      '✅ <strong>Save money:</strong> Upgrade your existing stock DualSense for less than half the price of a boutique pro controller.',
      '✅ <strong>Bespoke aesthetics:</strong> Choose transparent retro shells, soft-touch matte finishes, or textured ergonomic grips.',
      '✅ <strong>Pair with TMR:</strong> Combine paddles, mouse triggers, and magnetic TMR sticks for the ultimate indestructible tournament gamepad!',
    ],
  },
  cards: [
    {
      featured: true,
      title: 'Remappable Back Buttons (Paddles)',
      desc: 'Installation of 2 or 4 programmable rear tactile buttons on PS5 DualSense or Xbox Series controllers. Remap any button on the fly.',
      price: 'from £699',
    },
    {
      title: 'Smart Triggers & Bumpers (Clicky)',
      desc: 'Convert mushy L2/R2 triggers and bumpers into microswitch clicks for instant weapon discharge and reaction speed.',
      price: 'from £499',
    },
    {
      tag: '⚡ Modernization',
      tagClass: 'service-tag new-tag',
      title: 'USB-C Charging Port Conversion (PS4)',
      desc: 'Replace the fragile micro-USB port on your DualShock 4 with modern, robust USB-C fast charging.',
      price: '£299',
    },
    {
      title: 'Custom Shell Swap & USB-C Mod',
      desc: 'Replace worn housings with custom aftermarket shells or retrofit classic controllers (like GameCube or PS2) with USB-C boards.',
      price: 'Quote on request',
    },
    {
      tag: '🛠️ Installation & Parts',
      tagClass: 'service-tag bundle-tag',
      featured: true,
      borderAccent: true,
      title: 'Order DIY parts online – we install them!',
      desc: 'Found a shell, paddle kit, or clicky button kit online for your PS5, Xbox Series, PS4, Xbox One, PS1, PS2, PS3, or Xbox 360? Order the parts and bring them to our workshop. Not sure what fits? We offer free guidance before you order!',
      price: 'Consultation included',
    },
  ],
  ctaBtn: 'DISCUSS YOUR CUSTOM BUILD HERE',
  promo: {
    badge: '✨ HANDCRAFTED PRO CONTROLLERS',
    title: 'Shop Our Pre-Modded Controllers in the Store',
    subtitle: 'Want an esports-ready controller with clicky mouse triggers, paddles, or magnetic TMR sticks immediately? Browse our custom controllers in stock – verified with a 6-month warranty!',
    ctaText: 'SHOP MODDED CONTROLLERS HERE →',
  },
};

export function getCustomModsContent(lang: Locale = 'sv'): CustomModsContent {
  return lang === 'en' ? contentEn : contentSv;
}
