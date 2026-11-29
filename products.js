/* =====================================================================
   NADIYA BOUTIQUE – TUOTTEET
   NadiyaPublisher-ohjelma kirjoittaa tämän tiedoston automaattisesti
   samasta tiedosta kuin products.json. Älä muokkaa käsin: muutokset
   katoavat seuraavassa julkaisussa.

   Kentät:
     id         tunnus, esim. "puku-014" (näkyy linkissä nadiya.fi/#puku-014)
     category   "naiset", "miehet" tai "korut"
     published  julkaisuaika; uusimmat näytetään ensin, "Uusi"-merkki 30 pv
     sold       myyntipäivä tai null; myyty näkyy 30 pv ja poistuu sitten
     price      hinta euroina numerona tai null (= "Kysy hintaa")
     images     kuvat: small korttiin, large tuoteikkunaan; ensimmäinen on pääkuva
     name/desc  nimi ja kuvaus kolmella kielellä (fi, en, fa)
     source     hallintasovelluksen lähetyskansion nimi
   ===================================================================== */
window.NADIYA_PRODUCTS = [
  {
    "id": "puku-005",
    "category": "naiset",
    "published": "2026-11-29T14.37.53\u002B02:00",
    "sold": null,
    "price": null,
    "source": "20261129-132917-c75d",
    "images": [
      {
        "small": "images/products/puku-005-1-s.jpg",
        "large": "images/products/puku-005-1.jpg"
      }
    ],
    "name": {
      "fi": "Kukkakoristeltu mekko",
      "en": "Floral Dress",
      "fa": "پیراهن گلنگار"
    },
    "desc": {
      "fi": "Kukkakoristeltu mekko, joka henkii aitoutta ja kauneutta.",
      "en": "A floral dress full of authenticity and beauty.",
      "fa": "پیراهن گلنگار اصالت و زیبای"
    }
  },
  {
    "id": "puku-004",
    "category": "naiset",
    "published": "2026-11-29T14.37.52\u002B02:00",
    "sold": null,
    "price": null,
    "source": "20261129-131600-e331",
    "images": [
      {
        "small": "images/products/puku-004-1-s.jpg",
        "large": "images/products/puku-004-1.jpg"
      }
    ],
    "name": {
      "fi": "Käsin ommellut chadorit",
      "en": "Hand-sewn Chadors",
      "fa": "چادرهای دست‌دوز"
    },
    "desc": {
      "fi": "Käsin ommellut chadorit eri väreissä.",
      "en": "Hand-sewn chadors in different colours.",
      "fa": "چادر های دست دوز در رنگ‌های مختلف"
    }
  }
];
