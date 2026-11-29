// Example parts: real photos of work from the shop, shown on /parts (and the first four on the home page).
// A showcase, not a catalogue of what the shop can make; the page copy says so.
//
// Names, materials and processes are the owners' own, supplied on 2026-11-29. Where they gave no material
// or process for a part, the field is left out and the page shows nothing for it rather than a guess.
//
// Each photo file is named by the part's place in this array (01.jpg, 02.jpg, …):
// reorder the array and rename the files with it.

import type { ImageMetadata } from 'astro'
import flangedHubs from '../assets/carousel/01.jpg'
import flangedBodies from '../assets/carousel/02.jpg'
import drilledPlates from '../assets/carousel/03.jpg'
import bushingsOld from '../assets/carousel/04.jpg'
import sprocketsOld from '../assets/carousel/05.jpg'
import oneOffs from '../assets/carousel/06.jpg'
import groundShafts from '../assets/carousel/07.jpg'
import pulleys from '../assets/carousel/08.jpg'
import sprockets from '../assets/carousel/09.jpg'
import plastics from '../assets/carousel/10.jpg'
import collar from '../assets/carousel/11.jpg'
import hub from '../assets/carousel/12.jpg'
import pinSleeves from '../assets/carousel/13.jpg'
import rails from '../assets/carousel/14.jpg'
import shaftsOld from '../assets/carousel/15.jpg'
import ringOld from '../assets/carousel/16.jpg'

type Localized = { sk: string; en: string }

/** Material and process are kept here but hidden on the site for now; set true to show them again. */
export const showPartFacts = false

export type Part = {
  src: ImageMetadata
  name: Localized
  material?: Localized
  process?: Localized
  /** Crop anchor for the 4:5 plate when the subject is off-centre (sharp: 'top', 'left', 'attention', …). */
  position?: string
}

export const parts: Part[] = [
  {
    src: flangedHubs,
    name: { sk: 'Príruby', en: 'Flanges' },
    material: { sk: 'Oceľ S355', en: 'S355 steel' },
    process: {
      sk: 'Sústruženie, frézovanie, vŕtanie, rezanie závitov',
      en: 'Turning, milling, drilling, thread cutting',
    },
  },
  {
    src: flangedBodies,
    name: { sk: 'Príruby s bočnými otvormi', en: 'Flanges with cross holes' },
    material: { sk: 'Oceľ S355', en: 'S355 steel' },
    process: {
      sk: 'Sústruženie, frézovanie, vŕtanie, rezanie závitov',
      en: 'Turning, milling, drilling, thread cutting',
    },
  },
  {
    src: drilledPlates,
    name: { sk: 'Vŕtané dosky', en: 'Drilled plates' },
  },
  {
    src: bushingsOld,
    name: { sk: 'Puzdrá', en: 'Bushings' },
    material: { sk: 'Oceľ 15230', en: '15230 steel' },
    process: { sk: 'Zinkovanie', en: 'Zinc plating' },
  },
  {
    src: sprocketsOld,
    name: { sk: 'Ozubené kolesá s drážkou', en: 'Sprockets with keyways' },
  },
  {
    src: oneOffs,
    name: { sk: 'Rôzne diely', en: 'Assorted parts' },
    material: { sk: 'Oceľ S355', en: 'S355 steel' },
    process: {
      sk: 'Sústruženie, frézovanie, vŕtanie, rezanie závitov',
      en: 'Turning, milling, drilling, thread cutting',
    },
  },
  {
    src: groundShafts,
    name: { sk: 'Brúsené hriadele', en: 'Ground shafts' },
    material: { sk: 'Oceľ 42CrMo4', en: '42CrMo4 steel' },
    process: {
      sk: 'Sústruženie, podbrusovanie, nanášanie tvrdochrómu, brúsenie',
      en: 'Turning, pre-grinding, hard chrome plating, grinding',
    },
  },
  {
    src: pulleys,
    name: { sk: 'Remenica a ozubené kolesá', en: 'Pulley and gears' },
    material: {
      sk: 'Hliníková zliatina AW6040 (remenica), oceľ 14220 (ozubené kolesá)',
      en: 'AW6040 aluminium alloy (pulley), 14220 steel (gears)',
    },
    process: {
      sk: 'Sústruženie, frézovanie, odvaľovanie ozubenia, obrážanie drážky, nitridovanie',
      en: 'Turning, milling, gear hobbing, keyway slotting, nitriding',
    },
  },
  {
    src: sprockets,
    name: { sk: 'Ozubené kolesá', en: 'Sprockets and gears' },
    material: { sk: 'Oceľ S355', en: 'S355 steel' },
    process: { sk: 'Sústruženie, frézovanie, obrážanie drážky', en: 'Turning, milling, keyway slotting' },
  },
  {
    src: plastics,
    name: { sk: 'Rôzne výrobky z plastov', en: 'Assorted plastic parts' },
    material: { sk: 'POM, PA6, PA6-GF15, PE500, teflón', en: 'POM, PA6, PA6-GF15, PE500, PTFE' },
  },
  {
    src: collar,
    name: { sk: 'Upínač', en: 'Clamp' },
    material: { sk: 'Nehrdzavejúca oceľ 1.4301', en: '1.4301 stainless steel' },
    process: {
      sk: 'Sústruženie, frézovanie, vŕtanie, rezanie závitov, pílenie',
      en: 'Turning, milling, drilling, thread cutting, sawing',
    },
  },
  {
    src: hub,
    name: { sk: 'Náboj s drážkou', en: 'Hub with keyway' },
    material: { sk: 'Nehrdzavejúca oceľ 1.4404', en: '1.4404 stainless steel' },
    process: { sk: 'Sústruženie, vŕtanie, obrážanie drážky', en: 'Turning, drilling, keyway slotting' },
  },
  {
    src: pinSleeves,
    name: { sk: 'Brúsené diely a čap', en: 'Ground parts and a pin' },
    material: { sk: 'Oceľ 100Cr6, 14220, 42CrMo4', en: '100Cr6, 14220 and 42CrMo4 steel' },
    process: {
      sk: 'Rôzne tepelné úpravy (žíhanie, kalenie), brúsenie',
      en: 'Various heat treatments (annealing, hardening), grinding',
    },
  },
  {
    src: rails,
    name: { sk: 'Hliníkové platničky s frézovanými okienkami', en: 'Aluminium plates with milled windows' },
    material: { sk: 'Hliník', en: 'Aluminium' },
    process: { sk: 'Frézovanie', en: 'Milling' },
  },
  {
    src: shaftsOld,
    name: { sk: 'Hriadele', en: 'Shafts' },
    material: { sk: 'Nehrdzavejúca oceľ 1.4571', en: '1.4571 stainless steel' },
    process: { sk: 'Sústruženie, 4-osové frézovanie drážky', en: 'Turning, 4-axis milling of the slot' },
  },
  {
    src: ringOld,
    name: { sk: 'Chladič s vonkajšími a vnútornými drážkami', en: 'Heat sink with outer and inner grooves' },
    material: { sk: 'Hliník', en: 'Aluminium' },
  },
]
