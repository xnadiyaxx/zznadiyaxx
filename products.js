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
    "id": "puku-006",
    "category": "naiset",
    "published": "2026-11-30T20.32.52\u002B02:00",
    "sold": null,
    "price": null,
    "source": "20261130-202023-19a6",
    "images": [
      {
        "small": "images/products/puku-006-1-s.jpg",
        "large": "images/products/puku-006-1.jpg"
      },
      {
        "small": "images/products/puku-006-2-s.jpg",
        "large": "images/products/puku-006-2.jpg"
      },
      {
        "small": "images/products/puku-006-3-s.jpg",
        "large": "images/products/puku-006-3.jpg"
      },
      {
        "small": "images/products/puku-006-4-s.jpg",
        "large": "images/products/puku-006-4.jpg"
      },
      {
        "small": "images/products/puku-006-5-s.jpg",
        "large": "images/products/puku-006-5.jpg"
      },
      {
        "small": "images/products/puku-006-6-s.jpg",
        "large": "images/products/puku-006-6.jpg"
      }
    ],
    "name": {
      "fi": "Do Damana Khal -malli",
      "en": "Do Damana Khal Design",
      "fa": "مدل دو دامنه خال"
    },
    "desc": {
      "fi": "Malli \u0022Do Damana Khal\u0022 kertoo aitoudesta ja kauneudesta, joka ei koskaan mene pois muodista. Se kantaa sisällään tarinan siitä, kun äitimme ja isoäitimme olivat morsiamia. Se on perintö menneiltä sukupolvilta, joka loistaa tänäkin päivänä uudella ilmeellä.",
      "en": "The \u0022Do Damana Khal\u0022 design is a story of authenticity and beauty that never goes out of fashion. It carries the story of our mothers and grandmothers becoming brides, a legacy from past generations that still shines today with a fresh look.",
      "fa": "مدل «دو دامنه خال»؛ روایتی از اصالت و زیبایی که هیچ‌گاه از مد نمی‌افتد. قصه عروس شدن مادران و مادربزرگ‌هایمان را در دل خود دارد؛ میراثی از نسل‌های گذشته که امروز با رنگ‌وبویی تازه، همچنان می‌درخشد. ❤"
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
