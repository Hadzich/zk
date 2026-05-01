export const translations = {
  sr: {
    meta: {
      title: 'Žuti Kutak — Najbolje palačinke i vafli u Užicu | Dostava',
      description: 'Žuti Kutak je porodična poslastičarnica u Užicu sa najboljim palačinkama i vaflima. Ručno pravljeno od najkvalitetnijih sastojaka. Mališe Atanackovića 7. Naručite dostavu.',
      keywords: 'palačinke Užice, vafli Užice, Žuti Kutak, palačinkarnica, vafli dostava, palačinke dostava, nutella palačinke, poslastičarnica Užice, najbolje palačinke Srbija',
      schemaDescription: 'Žuti Kutak — porodična poslastičarnica u Užicu specijalizovana za ručno pravljene palačinke i vafle. Mališe Atanackovića 7.',
    },
    nav: {
      about: 'O nama',
      locations: 'Lokacija',
      delivery: 'Dostava',
      contact: 'Kontakt',
    },
    hero: {
      badge: 'Palačinke & Vafli — Užice',
      subtitle: 'Palačinke & Vafli — Užice',
      visitUs: 'Poseti nas',
      orderDelivery: 'Naruči dostavu',
      scroll: 'Skroluj',
    },
    about: {
      label: 'O nama',
      title: 'Palačinke i vafli iz snova',
      lead: 'Počeli smo kao dvoje ljudi sa strašću prema savršenim palačinkama i vaflima. Danas smo tim od 15 ljudi koji svakodnevno kreira nove kombinacije ukusa.',
      body: 'Žuti Kutak je porodična srpska poslastičarnica specijalizovana za palačinke i vafle. Svaka palačinka i svaki vafl su ručno pravljeni sa ljubavlju, od najkvalitetnijih sastojaka.',
      handmade: 'Ručni rad',
      teamMembers: 'Članova tima',
      locationsLabel: 'Lokacija',
      happyCustomers: 'Zadovoljnih kupaca',
    },
    marquee: ['Palačinke', 'Vafli', 'Nutella', 'Užice', 'Dostava', 'Ručni rad'],
    locations: {
      title: 'Naša lokacija',
      subtitle: 'Posetite nas u našoj poslastičarnici u Užicu',
      mapButton: 'Uputstva na mapi',
    },
    delivery: {
      title: 'Dostava',
      subtitle: 'Naručite naše palačinke i vafle direktno na vašu adresu',
      glovoDesc: 'Naručite putem Glovo aplikacije',
      korpaDesc: 'Naručite putem Wolt platforme',
    },
    contact: {
      title: 'Želite da naručite?',
      subtitle: 'Naručite direktno kod nas.',
    },
    footer: {
      tagline: 'Porodična poslastičarnica.\nNajbolje palačinke i vafli u Užicu.',
      navigation: 'Navigacija',
      locationsLabel: 'Lokacija',
      contactLabel: 'Kontakt',
      copyright: 'Žuti Kutak. Sva prava zadržana.',
    },
    cursor: {
      visit: 'Poseti',
      order: 'Naruči',
      call: 'Pozovi',
      map: 'Mapa',
      mmm: 'Mmm',
    },
  },
  en: {
    meta: {
      title: 'Žuti Kutak — Best Pancakes & Waffles in Užice | Delivery',
      description: 'Žuti Kutak is a family-owned pastry shop in Užice, Serbia, serving the best handmade pancakes and waffles. Made with premium ingredients. Mališe Atanackovića 7. Order delivery.',
      keywords: 'pancakes Užice, waffles Užice, Žuti Kutak, best pancakes Serbia, waffle delivery Užice, nutella pancakes, Užice desserts, handmade pancakes, crepes Užice',
      schemaDescription: 'Žuti Kutak — family-owned pastry shop in Užice, Serbia, specializing in handmade pancakes and waffles. Mališe Atanackovića 7.',
    },
    nav: {
      about: 'About',
      locations: 'Location',
      delivery: 'Delivery',
      contact: 'Contact',
    },
    hero: {
      badge: 'Pancakes & Waffles — Užice',
      subtitle: 'Pancakes & Waffles — Užice',
      visitUs: 'Visit us',
      orderDelivery: 'Order delivery',
      scroll: 'Scroll',
    },
    about: {
      label: 'About us',
      title: 'Pancakes and waffles from dreams',
      lead: 'We started as two people with a passion for perfect pancakes and waffles. Today we are a team of 15 people creating new flavor combinations every day.',
      body: 'Žuti Kutak is a family-owned Serbian pastry shop specializing in pancakes and waffles. Every pancake and waffle is handmade with love, using the finest ingredients.',
      handmade: 'Handmade',
      teamMembers: 'Team members',
      locationsLabel: 'Location',
      happyCustomers: 'Happy customers',
    },
    marquee: ['Pancakes', 'Waffles', 'Nutella', 'Užice', 'Delivery', 'Handmade'],
    locations: {
      title: 'Our location',
      subtitle: 'Visit us at our pastry shop in Užice',
      mapButton: 'Get directions',
    },
    delivery: {
      title: 'Delivery',
      subtitle: 'Order our pancakes and waffles delivered straight to your door',
      glovoDesc: 'Order via the Glovo app',
      korpaDesc: 'Order via the Wolt platform',
    },
    contact: {
      title: 'Want to order?',
      subtitle: 'Order directly from us.',
    },
    footer: {
      tagline: 'Family-owned pastry shop.\nBest pancakes and waffles in Užice.',
      navigation: 'Navigation',
      locationsLabel: 'Location',
      contactLabel: 'Contact',
      copyright: 'Žuti Kutak. All rights reserved.',
    },
    cursor: {
      visit: 'Visit',
      order: 'Order',
      call: 'Call',
      map: 'Map',
      mmm: 'Mmm',
    },
  },
} as const;

export type Lang = 'sr' | 'en';

export function t(lang: Lang) {
  return translations[lang];
}
