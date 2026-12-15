import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const STORAGE_KEY = "jmj_blueprint_complete_v7";
const GRID_FT = 2;
const BASE_SCALE = 20;
const PAD = 44;

const PRESET_META = {
  ref_48x26: { title: "Modern Residence — 3BHK + Deck & Spa", widthFt: 48, lengthFt: 26, wallHeightFt: 10 },
  compact_20x30: { title: "Compact 1BHK Residence (20×30 ft)", widthFt: 20, lengthFt: 30, wallHeightFt: 9.5 },
  standard_30x40: { title: "Standard 2BHK + Study (30×40 ft)", widthFt: 30, lengthFt: 40, wallHeightFt: 10 },
  villa_40x60: { title: "Grand Villa + Patio & Studio (40×60 ft)", widthFt: 40, lengthFt: 60, wallHeightFt: 10.5 },
};

function getWallLengthFt(el) {
  return Number(Math.max(el.wFt, el.hFt).toFixed(1));
}

function withDefaults(raw) {
  const data = raw || buildPresetDesign("ref_48x26");
  data.elements = (data.elements || []).map((el) => ({
    ...el,
    rotationDeg: el.rotationDeg || 0,
  }));
  data.furniture = (data.furniture || []).map((f) => ({
    ...f,
    name: f.name || f.kind,
    rotationDeg: f.rotationDeg || 0,
  }));
  data.textBoxes = data.textBoxes || [];
  data.arrows = (data.arrows || []).map((a) => ({
    ...a,
    style: a.style || "single",
  }));
  return data;
}

function buildPresetDesign(presetKey, customW = 48, customL = 26, customH = 10) {
  if (presetKey === "compact_20x30") {
    const hFt = 9.5;
    return withDefaults({
      title: PRESET_META.compact_20x30.title,
      preset: "compact_20x30",
      dimensions: { widthFt: 20, lengthFt: 30, wallHeightFt: hFt },
      finishes: { wallColor: "#d4d4d8", floorTile: "oak", showElectrical: true, showWallDims: true },
      deck: { hasDeck: false, xFt: 0, yFt: 0, wFt: 0, hFt: 0 },
      rooms: [
        { id: "r_c_liv", label: "LIVING & DINING", areaText: "180 sq.ft", xFt: 1.5, yFt: 1.5, wFt: 10, hFt: 15 },
        { id: "r_c_kit", label: "KITCHEN", areaText: "85 sq.ft", xFt: 11.5, yFt: 1.5, wFt: 7, hFt: 10 },
        { id: "r_c_bed", label: "BEDROOM", areaText: "140 sq.ft", xFt: 1.5, yFt: 17, wFt: 11, hFt: 11.5 },
        { id: "r_c_bath", label: "WC / BATH", areaText: "55 sq.ft", xFt: 12.5, yFt: 17, wFt: 6, hFt: 11.5 },
      ],
      elements: [
        { id: "cw1", type: "wall", label: "North Wall", xFt: 1, yFt: 1, wFt: 18, hFt: 0.65, heightFt: hFt },
        { id: "cw2", type: "wall", label: "West Wall", xFt: 1, yFt: 1, wFt: 0.65, hFt: 28, heightFt: hFt },
        { id: "cw3", type: "wall", label: "East Wall", xFt: 18.35, yFt: 1, wFt: 0.65, hFt: 28, heightFt: hFt },
        { id: "cw4", type: "wall", label: "South Wall", xFt: 1, yFt: 28.35, wFt: 18, hFt: 0.65, heightFt: hFt },
        { id: "cw5", type: "wall", label: "Kitchen Divider", xFt: 11.5, yFt: 1, wFt: 0.55, hFt: 11, heightFt: hFt },
        { id: "cw6", type: "wall", label: "Bed Partition", xFt: 1, yFt: 16.5, wFt: 17.5, hFt: 0.55, heightFt: hFt },
        { id: "cw7", type: "wall", label: "Bath Wall", xFt: 12.5, yFt: 16.5, wFt: 0.55, hFt: 12, heightFt: hFt },
        { id: "cd1", type: "door", xFt: 4.5, yFt: 28.35, wFt: 2.8, hFt: 0.65 },
        { id: "cd2", type: "door", xFt: 7, yFt: 16.5, wFt: 2.6, hFt: 0.55 },
        { id: "cd3", type: "door", xFt: 12.5, yFt: 22, wFt: 0.55, hFt: 2.4 },
        { id: "cwin1", type: "window", xFt: 4, yFt: 1, wFt: 3.6, hFt: 0.65 },
        { id: "cwin2", type: "window", xFt: 4, yFt: 21, wFt: 3.4, hFt: 0.65 },
      ],
      furniture: [
        { id: "cf1", kind: "Sectional Sofa", name: "Sectional Sofa", xFt: 2.2, yFt: 9.5, wFt: 5.5, hFt: 5 },
        { id: "cf2", kind: "Dining Table", name: "Dining Table", xFt: 3, yFt: 3.2, wFt: 4.8, hFt: 3.2 },
        { id: "cf3", kind: "Kitchen Counter", name: "Kitchen Counter", xFt: 14.5, yFt: 2.2, wFt: 3.2, hFt: 7.5 },
        { id: "cf4", kind: "Double Bed", name: "Double Bed", xFt: 6.5, yFt: 19, wFt: 5.2, hFt: 5.8 },
        { id: "cf5", kind: "Closet / Wardrobe", name: "Wardrobe", xFt: 2.1, yFt: 18.5, wFt: 1.8, hFt: 6.5 },
      ],
      electrical: [
        { id: "cel1", kind: "Ceiling Fan", xFt: 6, yFt: 12 },
        { id: "cel2", kind: "Ceiling Light", xFt: 15, yFt: 6.5 },
        { id: "cel3", kind: "Ceiling Fan", xFt: 9, yFt: 22.5 },
        { id: "cel4", kind: "Switch Board", xFt: 3.2, yFt: 27.2 },
      ],
      textBoxes: [],
      arrows: [],
    });
  }

  if (presetKey === "standard_30x40") {
    const hFt = 10;
    return withDefaults({
      title: PRESET_META.standard_30x40.title,
      preset: "standard_30x40",
      dimensions: { widthFt: 30, lengthFt: 40, wallHeightFt: hFt },
      finishes: { wallColor: "#d4d4d8", floorTile: "oak", showElectrical: true, showWallDims: true },
      deck: { hasDeck: false, xFt: 0, yFt: 0, wFt: 0, hFt: 0 },
      rooms: [
        { id: "r_s_liv", label: "LIVING & DINING", areaText: "340 sq.ft", xFt: 1.5, yFt: 1.5, wFt: 16, hFt: 18 },
        { id: "r_s_kit", label: "KITCHEN", areaText: "110 sq.ft", xFt: 17.5, yFt: 1.5, wFt: 11, hFt: 12 },
        { id: "r_s_std", label: "STUDY / ENTRY", areaText: "95 sq.ft", xFt: 17.5, yFt: 13.5, wFt: 11, hFt: 7.5 },
        { id: "r_s_b1", label: "BED 1", areaText: "185 sq.ft", xFt: 1.5, yFt: 20, wFt: 14, hFt: 18.5 },
        { id: "r_s_b2", label: "BED 2", areaText: "150 sq.ft", xFt: 15.5, yFt: 21, wFt: 13, hFt: 17.5 },
      ],
      elements: [
        { id: "sw1", type: "wall", label: "North Wall", xFt: 1, yFt: 1, wFt: 28, hFt: 0.65, heightFt: hFt },
        { id: "sw2", type: "wall", label: "West Wall", xFt: 1, yFt: 1, wFt: 0.65, hFt: 38, heightFt: hFt },
        { id: "sw3", type: "wall", label: "East Wall", xFt: 28.35, yFt: 1, wFt: 0.65, hFt: 38, heightFt: hFt },
        { id: "sw4", type: "wall", label: "South Wall", xFt: 1, yFt: 38.35, wFt: 28, hFt: 0.65, heightFt: hFt },
        { id: "sw5", type: "wall", label: "Center Spine Wall", xFt: 17.5, yFt: 1, wFt: 0.55, hFt: 20, heightFt: hFt },
        { id: "sw6", type: "wall", label: "Study Partition", xFt: 17.5, yFt: 13.5, wFt: 11, hFt: 0.55, heightFt: hFt },
        { id: "sw7", type: "wall", label: "Mid Cross Wall", xFt: 1, yFt: 19.8, wFt: 27.5, hFt: 0.55, heightFt: hFt },
        { id: "sw8", type: "wall", label: "Bedroom Divider", xFt: 15.5, yFt: 20, wFt: 0.55, hFt: 18.5, heightFt: hFt },
        { id: "sd1", type: "door", xFt: 21.5, yFt: 38.35, wFt: 3, hFt: 0.65 },
        { id: "sd2", type: "door", xFt: 9, yFt: 19.8, wFt: 2.8, hFt: 0.55 },
        { id: "sd3", type: "door", xFt: 15.5, yFt: 25, wFt: 0.55, hFt: 2.8 },
        { id: "swin1", type: "window", xFt: 5, yFt: 1, wFt: 4.5, hFt: 0.65 },
        { id: "swin2", type: "window", xFt: 5, yFt: 38.35, wFt: 4.5, hFt: 0.65 },
        { id: "swin3", type: "window", xFt: 20, yFt: 38.35, wFt: 4, hFt: 0.65 },
      ],
      furniture: [
        { id: "sf1", kind: "Sectional Sofa", name: "Sectional Sofa", xFt: 2.4, yFt: 10, wFt: 6.5, hFt: 6.2 },
        { id: "sf2", kind: "Dining Table", name: "Dining Table", xFt: 6, yFt: 3.5, wFt: 6.2, hFt: 3.6 },
        { id: "sf3", kind: "Kitchen Counter", name: "Kitchen Counter", xFt: 24.5, yFt: 2.2, wFt: 3.4, hFt: 9.5 },
        { id: "sf4", kind: "Double Bed", name: "Master Bed", xFt: 7.5, yFt: 23, wFt: 5.8, hFt: 6.2 },
        { id: "sf5", kind: "Closet / Wardrobe", name: "Wardrobe", xFt: 2.2, yFt: 22.5, wFt: 2, hFt: 8 },
        { id: "sf6", kind: "Double Bed", name: "Guest Bed", xFt: 21, yFt: 24, wFt: 5.4, hFt: 6 },
      ],
      electrical: [
        { id: "sel1", kind: "Ceiling Fan", xFt: 8.5, yFt: 13 },
        { id: "sel2", kind: "Ceiling Light", xFt: 22.5, yFt: 7 },
        { id: "sel3", kind: "Ceiling Fan", xFt: 9.5, yFt: 28 },
        { id: "sel4", kind: "Ceiling Fan", xFt: 22.5, yFt: 28 },
        { id: "sel5", kind: "Switch Board", xFt: 20.5, yFt: 37 },
      ],
      textBoxes: [],
      arrows: [],
    });
  }

  if (presetKey === "villa_40x60") {
    const hFt = 10.5;
    return withDefaults({
      title: PRESET_META.villa_40x60.title,
      preset: "villa_40x60",
      dimensions: { widthFt: 40, lengthFt: 60, wallHeightFt: hFt },
      finishes: { wallColor: "#d4d4d8", floorTile: "oak", showElectrical: true, showWallDims: true },
      deck: { hasDeck: true, xFt: 1, yFt: 42, wFt: 16, hFt: 17 },
      rooms: [
        { id: "r_v_liv", label: "GRAND LIVING", areaText: "420 sq.ft", xFt: 1.5, yFt: 18, wFt: 16, hFt: 23 },
        { id: "r_v_din", label: "DINING & KITCHEN", areaText: "340 sq.ft", xFt: 1.5, yFt: 1.5, wFt: 22, hFt: 16 },
        { id: "r_v_b1", label: "PRIMARY SUITE", areaText: "240 sq.ft", xFt: 24, yFt: 1.5, wFt: 14.5, hFt: 19 },
        { id: "r_v_b2", label: "BEDROOM 2", areaText: "190 sq.ft", xFt: 18, yFt: 21, wFt: 10.5, hFt: 18 },
        { id: "r_v_b3", label: "BEDROOM 3", areaText: "190 sq.ft", xFt: 28.5, yFt: 21, wFt: 10, hFt: 18 },
        { id: "r_v_lounge", label: "STUDIO / SPA LOUNGE", areaText: "260 sq.ft", xFt: 18, yFt: 40, wFt: 20.5, hFt: 18.5 },
      ],
      elements: [
        { id: "vw1", type: "wall", label: "North Wall", xFt: 1, yFt: 1, wFt: 38, hFt: 0.7, heightFt: hFt },
        { id: "vw2", type: "wall", label: "West Wing Wall", xFt: 1, yFt: 1, wFt: 0.7, hFt: 40, heightFt: hFt },
        { id: "vw3", type: "wall", label: "East Wall", xFt: 38.3, yFt: 1, wFt: 0.7, hFt: 58, heightFt: hFt },
        { id: "vw4", type: "wall", label: "South Lounge Wall", xFt: 17.5, yFt: 58.3, wFt: 21.5, hFt: 0.7, heightFt: hFt },
        { id: "vw5", type: "wall", label: "Suite Divider", xFt: 23.5, yFt: 1, wFt: 0.6, hFt: 20, heightFt: hFt },
        { id: "vw6", type: "wall", label: "Dining Partition", xFt: 1.5, yFt: 17.5, wFt: 22, hFt: 0.6, heightFt: hFt },
        { id: "vw7", type: "wall", label: "Mid Wing Wall", xFt: 17.5, yFt: 20.5, wFt: 21, hFt: 0.6, heightFt: hFt },
        { id: "vw8", type: "wall", label: "Bed 2/3 Wall", xFt: 28.5, yFt: 20.5, wFt: 0.6, hFt: 18.5, heightFt: hFt },
        { id: "vw9", type: "wall", label: "Lounge Partition", xFt: 17.5, yFt: 39, wFt: 21, hFt: 0.6, heightFt: hFt },
        { id: "vw10", type: "wall", label: "Central Corridor Wall", xFt: 17.5, yFt: 20.5, wFt: 0.6, hFt: 38, heightFt: hFt },
        { id: "vd1", type: "door", xFt: 20, yFt: 58.3, wFt: 3.2, hFt: 0.7 },
        { id: "vd2", type: "door", xFt: 10, yFt: 40.5, wFt: 3, hFt: 0.6 },
        { id: "vwin1", type: "window", xFt: 6, yFt: 1, wFt: 5, hFt: 0.7 },
        { id: "vwin2", type: "window", xFt: 21, yFt: 20.5, wFt: 4, hFt: 0.6 },
        { id: "vwin3", type: "window", xFt: 31.5, yFt: 20.5, wFt: 4, hFt: 0.6 },
      ],
      furniture: [
        { id: "vf1", kind: "Sectional Sofa", name: "Sectional Sofa", xFt: 2.5, yFt: 22, wFt: 7.5, hFt: 7.5 },
        { id: "vf2", kind: "Dining Table", name: "Dining Table", xFt: 5, yFt: 4.5, wFt: 7, hFt: 4.2 },
        { id: "vf3", kind: "Kitchen Counter", name: "Kitchen Counter", xFt: 19, yFt: 2.2, wFt: 3.8, hFt: 12 },
        { id: "vf4", kind: "Double Bed", name: "King Bed", xFt: 30.5, yFt: 5, wFt: 6.2, hFt: 6.5 },
        { id: "vf5", kind: "Closet / Wardrobe", name: "Walk-in Closet", xFt: 24.5, yFt: 5, wFt: 2, hFt: 8 },
        { id: "vf6", kind: "Single Bed", name: "Single Bed 1", xFt: 21.5, yFt: 24, wFt: 4, hFt: 6 },
        { id: "vf7", kind: "Single Bed", name: "Single Bed 2", xFt: 32, yFt: 24, wFt: 4, hFt: 6 },
        { id: "vf8", kind: "Swimming Pool", name: "Swimming Pool", xFt: 2.5, yFt: 44, wFt: 11, hFt: 6.5 },
        { id: "vf9", kind: "Lounge Sofa", name: "Patio Sofa", xFt: 3, yFt: 53.5, wFt: 8, hFt: 3.5 },
        { id: "vf10", kind: "Under Water Tank", name: "Under Water Tank", xFt: 19, yFt: 52, wFt: 4.5, hFt: 4.5 },
      ],
      electrical: [
        { id: "vel1", kind: "Ceiling Fan", xFt: 9.5, yFt: 28 },
        { id: "vel2", kind: "Ceiling Light", xFt: 10, yFt: 8 },
        { id: "vel3", kind: "Ceiling Fan", xFt: 33.5, yFt: 9.5 },
        { id: "vel4", kind: "Ceiling Fan", xFt: 23.5, yFt: 28 },
        { id: "vel5", kind: "Ceiling Fan", xFt: 33.5, yFt: 28 },
        { id: "vel6", kind: "Switch Board", xFt: 19, yFt: 56 },
      ],
      textBoxes: [],
      arrows: [],
    });
  }

  const scaleX = presetKey === "custom" ? customW / 48 : 1;
  const scaleY = presetKey === "custom" ? customL / 26 : 1;
  const wFt = presetKey === "custom" ? customW : 48;
  const lFt = presetKey === "custom" ? customL : 26;
  const hFt = presetKey === "custom" ? customH : 10;
  const sx = (v) => Number((v * scaleX).toFixed(1));
  const sy = (v) => Number((v * scaleY).toFixed(1));

  return withDefaults({
    title: presetKey === "custom" ? `Custom Residence (${wFt}×${lFt} ft)` : PRESET_META.ref_48x26.title,
    preset: presetKey === "custom" ? "custom" : "ref_48x26",
    dimensions: { widthFt: wFt, lengthFt: lFt, wallHeightFt: hFt },
    finishes: { wallColor: "#d4d4d8", floorTile: "oak", showElectrical: true, showWallDims: true },
    deck: { hasDeck: true, xFt: sx(1), yFt: sy(1), wFt: sx(11), hFt: sy(24) },
    rooms: [
      { id: "r_liv", label: "LIVING & DINING", areaText: "387 sq.ft", xFt: sx(13), yFt: sy(2), wFt: sx(13), hFt: sy(22) },
      { id: "r_b2", label: "BED 2", areaText: "73 sq.ft", xFt: sx(26.5), yFt: sy(2), wFt: sx(4.5), hFt: sy(10) },
      { id: "r_b3", label: "BED 3", areaText: "73 sq.ft", xFt: sx(31.5), yFt: sy(2), wFt: sx(4.5), hFt: sy(10) },
      { id: "r_wc1", label: "WC", areaText: "17 sq.ft", xFt: sx(36.5), yFt: sy(2), wFt: sx(4), hFt: sy(6.5) },
      { id: "r_lau", label: "LAUNDRY", areaText: "74 sq.ft", xFt: sx(41), yFt: sy(2), wFt: sx(6), hFt: sy(10) },
      { id: "r_ent", label: "ENTRY", areaText: "104 sq.ft", xFt: sx(36.5), yFt: sy(12.5), wFt: sx(10.5), hFt: sy(6.5) },
      { id: "r_b1", label: "BED 1", areaText: "96 sq.ft", xFt: sx(24), yFt: sy(13), wFt: sx(6.5), hFt: sy(11.5) },
      { id: "r_wc2", label: "WC", areaText: "59 sq.ft", xFt: sx(31), yFt: sy(13), wFt: sx(5), hFt: sy(11.5) },
      { id: "r_sau", label: "SAUNA", areaText: "46 sq.ft", xFt: sx(36.5), yFt: sy(19), wFt: sx(5.5), hFt: sy(5.5) },
    ],
    elements: [
      { id: "w_top", type: "wall", label: "North Outer Wall", xFt: sx(12), yFt: sy(1), wFt: sx(35.5), hFt: 0.65, heightFt: hFt },
      { id: "w_left", type: "wall", label: "West Living Wall", xFt: sx(12), yFt: sy(1), wFt: 0.65, hFt: sy(24), heightFt: hFt },
      { id: "w_bot", type: "wall", label: "South Outer Wall", xFt: sx(12), yFt: sy(24.35), wFt: sx(30.5), hFt: 0.65, heightFt: hFt },
      { id: "w_right_u", type: "wall", label: "East Wing Wall", xFt: sx(46.8), yFt: sy(1), wFt: 0.65, hFt: sy(18.5), heightFt: hFt },
      { id: "w_div_1", type: "wall", label: "Bed 2 Partition", xFt: sx(26), yFt: sy(1), wFt: 0.5, hFt: sy(11.5), heightFt: hFt },
      { id: "w_div_2", type: "wall", label: "Bed 3 Partition", xFt: sx(31), yFt: sy(1), wFt: 0.5, hFt: sy(11.5), heightFt: hFt },
      { id: "w_div_3", type: "wall", label: "WC1 Partition", xFt: sx(36), yFt: sy(1), wFt: 0.5, hFt: sy(11.5), heightFt: hFt },
      { id: "w_div_4", type: "wall", label: "Laundry Partition", xFt: sx(40.5), yFt: sy(1), wFt: 0.5, hFt: sy(11.5), heightFt: hFt },
      { id: "w_mid_h", type: "wall", label: "Corridor Header Wall", xFt: sx(23.5), yFt: sy(12.2), wFt: sx(23.5), hFt: 0.5, heightFt: hFt },
      { id: "w_b1_l", type: "wall", label: "Bed 1 Left Wall", xFt: sx(23.5), yFt: sy(12.2), wFt: 0.5, hFt: sy(12.5), heightFt: hFt },
      { id: "w_b1_r", type: "wall", label: "Bed 1 / WC2 Wall", xFt: sx(30.5), yFt: sy(12.2), wFt: 0.5, hFt: sy(12.5), heightFt: hFt },
      { id: "w_wc2_r", type: "wall", label: "WC2 Right Wall", xFt: sx(36), yFt: sy(12.2), wFt: 0.5, hFt: sy(12.5), heightFt: hFt },
      { id: "w_sau_l", type: "wall", label: "Sauna Partition", xFt: sx(36), yFt: sy(18.8), wFt: sx(6.5), hFt: 0.5, heightFt: hFt },
      { id: "w_sau_r", type: "wall", label: "Sauna Side Wall", xFt: sx(42), yFt: sy(18.8), wFt: 0.5, hFt: sy(6), heightFt: hFt },
      { id: "w_niche_1", type: "niche", label: "Wall Niche", xFt: sx(15.5), yFt: sy(1), wFt: sx(4.5), hFt: 0.8 },

      { id: "d_deck", type: "door", xFt: sx(12), yFt: sy(17.5), wFt: 0.65, hFt: 2.8 },
      { id: "d_entry", type: "door", xFt: sx(38), yFt: sy(12.2), wFt: 2.5, hFt: 0.5 },
      { id: "d_b2", type: "door", xFt: sx(27.5), yFt: sy(12.2), wFt: 2.2, hFt: 0.5 },
      { id: "d_b3", type: "door", xFt: sx(32.5), yFt: sy(12.2), wFt: 2.2, hFt: 0.5 },
      { id: "d_b1", type: "door", xFt: sx(26.5), yFt: sy(12.2), wFt: 2.2, hFt: 0.5 },
      { id: "win_liv_l", type: "window", xFt: sx(12), yFt: sy(4), wFt: 0.65, hFt: 3.4 },
      { id: "win_b2", type: "window", xFt: sx(27.5), yFt: sy(1), wFt: 2.6, hFt: 0.65 },
      { id: "win_b3", type: "window", xFt: sx(32.5), yFt: sy(1), wFt: 2.6, hFt: 0.65 },
      { id: "win_b1", type: "window", xFt: sx(25.5), yFt: sy(24.35), wFt: 3.2, hFt: 0.65 },
    ],
    furniture: [
      { id: "f_sofa", kind: "Sectional Sofa", name: "Sectional Sofa", xFt: sx(14.2), yFt: sy(3.2), wFt: sx(6.8), hFt: sy(6.2) },
      { id: "f_dining", kind: "Dining Table", name: "Dining Table", xFt: sx(16.2), yFt: sy(13.8), wFt: sx(6.2), hFt: sy(3.6) },
      { id: "f_kitchen", kind: "Kitchen Counter", name: "Kitchen Counter", xFt: sx(14), yFt: sy(21.4), wFt: sx(9.2), hFt: sy(2.6) },
      { id: "f_bed2", kind: "Single Bed", name: "Single Bed", xFt: sx(27.2), yFt: sy(3.2), wFt: sx(3), hFt: sy(4.8) },
      { id: "f_bed3", kind: "Single Bed", name: "Single Bed", xFt: sx(32.2), yFt: sy(3.2), wFt: sx(3), hFt: sy(4.8) },
      { id: "f_bed1", kind: "Double Bed", name: "Double Bed", xFt: sx(25.2), yFt: sy(17.8), wFt: sx(4.6), hFt: sy(5.4) },
      { id: "f_closet1", kind: "Closet / Wardrobe", name: "Wardrobe", xFt: sx(24.1), yFt: sy(13.2), wFt: sx(1.6), hFt: sy(8.5) },
      { id: "f_laundry", kind: "Kitchen Counter", name: "Washer Bench", xFt: sx(42.2), yFt: sy(2.5), wFt: sx(4.2), hFt: sy(3.2) },
      { id: "f_sauna", kind: "Closet / Wardrobe", name: "Sauna Bench", xFt: sx(37.2), yFt: sy(19.6), wFt: sx(4.2), hFt: sy(4.2) },
      { id: "f_spa", kind: "Spa / Hot Tub", name: "Hot Tub", xFt: sx(2.5), yFt: sy(2.5), wFt: sx(6.5), hFt: sy(6.5) },
      { id: "f_deck_s1", kind: "Lounge Sofa", name: "Deck Sofa", xFt: sx(2.2), yFt: sy(12.2), wFt: sx(6.8), hFt: sy(2.8) },
      { id: "f_deck_s2", kind: "Lounge Sofa", name: "Deck Sofa", xFt: sx(2.2), yFt: sy(19.8), wFt: sx(6.8), hFt: sy(2.8) },
      { id: "f_plant1", kind: "Plant", name: "Plant", xFt: sx(10.6), yFt: sy(2.4), wFt: sx(1.2), hFt: sy(1.2) },
      { id: "f_plant2", kind: "Plant", name: "Plant", xFt: sx(10.6), yFt: sy(15.2), wFt: sx(1.2), hFt: sy(1.2) },
    ],
    electrical: [
      { id: "el_1", kind: "Ceiling Fan", xFt: sx(17.5), yFt: sy(6.5) },
      { id: "el_2", kind: "Ceiling Light", xFt: sx(19.2), yFt: sy(15.5) },
      { id: "el_3", kind: "Socket", xFt: sx(18.5), yFt: sy(22.6) },
      { id: "el_4", kind: "Junction Box", xFt: sx(28.7), yFt: sy(6) },
      { id: "el_5", kind: "Ceiling Light", xFt: sx(33.7), yFt: sy(6) },
      { id: "el_6", kind: "Ceiling Fan", xFt: sx(27.5), yFt: sy(20.5) },
      { id: "el_7", kind: "Switch Board", xFt: sx(37.5), yFt: sy(14.5) },
    ],
    textBoxes: [],
    arrows: [],
  });
}

let state = loadState();
let historyStack = [];
let activeTool = "select";
let selectedItems = [];
let dragMove = null;
let drawCreation = null;
let marqueeSelect = null;
let shiftSnapping = false;
let zoomFactor = 1.0;

// DOM elements
const canvas = document.getElementById("floorCanvas");
const ctx = canvas.getContext("2d");
const titleInput = document.getElementById("blueprintTitle");
const layoutPresetSelect = document.getElementById("layoutPresetSelect");
const plotWidthInput = document.getElementById("plotWidth");
const plotLengthInput = document.getElementById("plotLength");
const wallHeightInput = document.getElementById("wallHeightInput");
const showWallDimsToggle = document.getElementById("showWallDimsToggle");
const itemSubTypeSelect = document.getElementById("itemSubType");
const subTypeLabel = document.getElementById("subTypeLabel");
const subTypeBox = document.getElementById("subTypeBox");
const snapIndicator = document.getElementById("snapIndicator");
const wallColorSelect = document.getElementById("wallColorSelect");
const floorTileSelect = document.getElementById("floorTileSelect");
const showElectricalToggle = document.getElementById("showElectricalToggle");
const wallScheduleInfo = document.getElementById("wallScheduleInfo");
const countsInfo = document.getElementById("countsInfo");
const exportStatus = document.getElementById("exportStatus");
const view2D = document.getElementById("view2D");
const view3D = document.getElementById("view3D");
const tab2D = document.getElementById("tab2D");
const tab3D = document.getElementById("tab3D");
const walkHint = document.getElementById("walkHint");
const orbitModeBtn = document.getElementById("orbitModeBtn");
const walkModeBtn = document.getElementById("walkModeBtn");

// Zoom DOM
const zoomSlider = document.getElementById("zoomSlider");
const zoomOutBtn = document.getElementById("zoomOutBtn");
const zoomInBtn = document.getElementById("zoomInBtn");
const zoomResetBtn = document.getElementById("zoomResetBtn");
const zoomReadout = document.getElementById("zoomReadout");

// Right-panel Inspector DOM
const inspectorEmptyMsg = document.getElementById("inspectorEmptyMsg");
const multiSelectBox = document.getElementById("multiSelectBox");
const multiCountBadge = document.getElementById("multiCountBadge");
const inspectorForm = document.getElementById("inspectorForm");
const propItemCategory = document.getElementById("propItemCategory");
const propNameGroup = document.getElementById("propNameGroup");
const propNameLabel = document.getElementById("propNameLabel");
const propNameInput = document.getElementById("propNameInput");
const propArrowStyleGroup = document.getElementById("propArrowStyleGroup");
const propArrowStyleSelect = document.getElementById("propArrowStyleSelect");
const propSizeGroup = document.getElementById("propSizeGroup");
const propLengthInput = document.getElementById("propLengthInput");
const propWidthInput = document.getElementById("propWidthInput");
const propHeightBox = document.getElementById("propHeightBox");
const propHeightInput = document.getElementById("propHeightInput");
const propRotBox = document.getElementById("propRotBox");
const propRotationInput = document.getElementById("propRotationInput");
const propXInput = document.getElementById("propXInput");
const propYInput = document.getElementById("propYInput");
const propRotateBtns = document.getElementById("propRotateBtns");

function currentScale() {
  return BASE_SCALE * zoomFactor;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return withDefaults(raw ? JSON.parse(raw) : buildPresetDesign("ref_48x26"));
  } catch {
    return buildPresetDesign("ref_48x26");
  }
}

function saveState(pushUndo = true) {
  if (pushUndo) {
    historyStack.push(JSON.stringify(state));
    if (historyStack.length > 30) historyStack.shift();
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  syncUI();
  render2D();
  if (!view3D.classList.contains("hidden")) rebuild3DScene();
}

function positionCoord(val, useShift = shiftSnapping) {
  if (useShift) return Math.round(val / GRID_FT) * GRID_FT;
  return Math.round(val * 10) / 10;
}

function clampFt(val, maxFt, sizeFt = 0) {
  return Math.max(0, Math.min(maxFt - sizeFt, val));
}

function isSelected(list, id) {
  return selectedItems.some((s) => s.list === list && s.id === id);
}

function getItemByRef(ref) {
  return state[ref.list]?.find((i) => i.id === ref.id) || null;
}

function getSingleSelectedItem() {
  if (selectedItems.length !== 1) return null;
  return getItemByRef(selectedItems[0]);
}

function updateSnapIndicator() {
  if (!snapIndicator) return;
  snapIndicator.classList.toggle("snapping", shiftSnapping);
  snapIndicator.innerHTML = shiftSnapping
    ? `Mode: <strong>Grid Snap (2ft)</strong> — <kbd>Shift</kbd> active`
    : `Mode: <strong>Free Drag</strong> (Hold <kbd>Shift</kbd> for 2ft grid snap)`;
}

function setZoom(newZoom) {
  zoomFactor = Math.max(0.5, Math.min(2.5, Number(newZoom.toFixed(2))));
  const pct = Math.round(zoomFactor * 100);
  zoomSlider.value = pct;
  zoomReadout.textContent = `${pct}%`;
  render2D();
}

function deleteSelected() {
  if (!selectedItems.length) return;
  const idsByList = {};
  selectedItems.forEach((s) => {
    idsByList[s.list] = idsByList[s.list] || new Set();
    idsByList[s.list].add(s.id);
  });
  Object.keys(idsByList).forEach((listName) => {
    if (Array.isArray(state[listName])) {
      state[listName] = state[listName].filter((item) => !idsByList[listName].has(item.id));
    }
  });
  selectedItems = [];
  saveState();
}

function rotateSelectedBy(deltaDeg) {
  if (!selectedItems.length) return;
  selectedItems.forEach((ref) => {
    const item = getItemByRef(ref);
    if (!item || item.xFt === undefined) return;

    const prevDeg = item.rotationDeg || 0;
    const nextDeg = (((prevDeg + deltaDeg) % 360) + 360) % 360;

    if (Math.abs(deltaDeg) === 90 && item.wFt && item.hFt) {
      const centerX = item.xFt + item.wFt / 2;
      const centerY = item.yFt + item.hFt / 2;
      const oldW = item.wFt;
      item.wFt = item.hFt;
      item.hFt = oldW;
      item.xFt = clampFt(Number((centerX - item.wFt / 2).toFixed(1)), state.dimensions.widthFt, item.wFt);
      item.yFt = clampFt(Number((centerY - item.hFt / 2).toFixed(1)), state.dimensions.lengthFt, item.hFt);
    }

    item.rotationDeg = nextDeg;
  });
  saveState();
}

function syncUI() {
  titleInput.value = state.title;
  layoutPresetSelect.value = state.preset || "custom";
  plotWidthInput.value = state.dimensions.widthFt;
  plotLengthInput.value = state.dimensions.lengthFt;
  wallHeightInput.value = state.dimensions.wallHeightFt;
  showWallDimsToggle.checked = state.finishes.showWallDims !== false;
  wallColorSelect.value = state.finishes.wallColor;
  floorTileSelect.value = state.finishes.floorTile;
  showElectricalToggle.checked = state.finishes.showElectrical;

  const walls = state.elements.filter((e) => e.type === "wall");
  const totalWallRun = walls.reduce((sum, w) => sum + getWallLengthFt(w), 0).toFixed(1);
  wallScheduleInfo.textContent = `Total Wall Run: ${totalWallRun} ft • Wall Ht: ${state.dimensions.wallHeightFt} ft`;
  countsInfo.textContent = `Walls: ${walls.length} • Rooms: ${state.rooms.length} • Items: ${state.furniture.length + state.electrical.length}`;

  if (selectedItems.length === 0) {
    inspectorEmptyMsg.classList.remove("hidden");
    multiSelectBox.classList.add("hidden");
    inspectorForm.classList.add("hidden");
  } else if (selectedItems.length > 1) {
    inspectorEmptyMsg.classList.add("hidden");
    multiSelectBox.classList.remove("hidden");
    inspectorForm.classList.add("hidden");
    multiCountBadge.textContent = `${selectedItems.length} ITEMS SELECTED`;
  } else {
    inspectorEmptyMsg.classList.add("hidden");
    multiSelectBox.classList.add("hidden");
    inspectorForm.classList.remove("hidden");

    const ref = selectedItems[0];
    const item = getItemByRef(ref);
    if (!item) return;

    const cat =
      ref.list === "elements"
        ? (item.type === "niche" ? "WALL NICHE (DASHED)" : (item.type || "ELEMENT").toUpperCase())
        : ref.list === "furniture"
        ? "FURNITURE / FEATURE"
        : ref.list === "rooms"
        ? "ROOM"
        : ref.list === "textBoxes"
        ? "TEXT BOX"
        : ref.list === "arrows"
        ? "PRESENTATION ARROW"
        : "ELECTRICAL POINT";
    propItemCategory.textContent = cat;

    if (ref.list === "furniture") {
      propNameGroup.classList.remove("hidden");
      propNameLabel.textContent = "Furniture / Feature Name";
      propNameInput.value = item.name || item.kind || "";
    } else if (ref.list === "rooms") {
      propNameGroup.classList.remove("hidden");
      propNameLabel.textContent = "Room Name";
      propNameInput.value = item.label || "";
    } else if (item.type === "wall" || item.type === "niche") {
      propNameGroup.classList.remove("hidden");
      propNameLabel.textContent = item.type === "niche" ? "Niche Label" : "Wall Label";
      propNameInput.value = item.label || (item.type === "niche" ? "Wall Niche" : "Wall");
    } else if (ref.list === "textBoxes") {
      propNameGroup.classList.remove("hidden");
      propNameLabel.textContent = "Text Content";
      propNameInput.value = item.text || "";
    } else if (ref.list === "arrows") {
      propNameGroup.classList.remove("hidden");
      propNameLabel.textContent = "Arrow Note (Optional)";
      propNameInput.value = item.label || "";
    } else {
      propNameGroup.classList.add("hidden");
    }

    propArrowStyleGroup.classList.toggle("hidden", ref.list !== "arrows");
    if (ref.list === "arrows") {
      propArrowStyleSelect.value = item.style || "single";
    }

    const hasBox = item.wFt !== undefined && item.hFt !== undefined;
    propSizeGroup.classList.toggle("hidden", !hasBox);
    propRotBox.classList.toggle("hidden", !hasBox);
    propRotateBtns.classList.toggle("hidden", !hasBox);

    if (hasBox) {
      propLengthInput.value = Number(item.wFt.toFixed(2));
      propWidthInput.value = Number(item.hFt.toFixed(2));
      propRotationInput.value = item.rotationDeg || 0;
    }

    const isWall = item.type === "wall";
    propHeightBox.classList.toggle("hidden", !isWall);
    if (isWall) {
      propHeightInput.value = item.heightFt || state.dimensions.wallHeightFt;
    }

    propXInput.value = Number(item.xFt.toFixed(1));
    propYInput.value = Number(item.yFt.toFixed(1));
  }

  updateSnapIndicator();
}

function showExportMsg(text) {
  exportStatus.textContent = text;
  exportStatus.classList.remove("hidden");
  setTimeout(() => exportStatus.classList.add("hidden"), 3500);
}

// ---------------- NON-OVERLAPPING LABEL ENGINE ----------------
function drawNonOverlappingText(text, x, y, font, color, placedRects, align = "left", bgPill = false) {
  if (!text) return false;
  ctx.save();
  ctx.font = font;
  const metrics = ctx.measureText(text);
  const textW = metrics.width + (bgPill ? 8 : 2);
  const textH = 12;

  const left = align === "center" ? x - textW / 2 : x;
  const top = y - textH + 2;

  const overlaps = placedRects.some(
    (r) => left < r.right + 3 && left + textW > r.left - 3 && top < r.bottom + 2 && top + textH > r.top - 2
  );
  if (overlaps) {
    ctx.restore();
    return false;
  }

  placedRects.push({ left, top, right: left + textW, bottom: top + textH });

  if (bgPill) {
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.fillRect(left - 2, top, textW + 2, textH);
  }

  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
  ctx.restore();
  return true;
}

// ---------------- ARCHITECTURAL 2D FLOOR PLAN ----------------
function render2D() {
  const sc = currentScale();
  const wPx = state.dimensions.widthFt * sc;
  const hPx = state.dimensions.lengthFt * sc;
  canvas.width = Math.round(wPx + PAD * 2);
  canvas.height = Math.round(hPx + PAD * 2);

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const placedRects = [];

  const totalArea = state.dimensions.widthFt * state.dimensions.lengthFt;
  ctx.fillStyle = "#1f2937";
  ctx.font = "600 12px system-ui, sans-serif";
  ctx.fillText(
    `${state.title} — ${state.dimensions.widthFt} ft × ${state.dimensions.lengthFt} ft (${totalArea.toLocaleString()} sq.ft) • Wall Ht: ${state.dimensions.wallHeightFt} ft`,
    PAD,
    PAD - 16
  );

  // Architectural grid
  ctx.strokeStyle = "rgba(17, 24, 39, 0.06)";
  ctx.lineWidth = 1;
  for (let ft = 0; ft <= state.dimensions.widthFt; ft += GRID_FT) {
    const x = PAD + ft * sc;
    ctx.beginPath();
    ctx.moveTo(x, PAD);
    ctx.lineTo(x, PAD + hPx);
    ctx.stroke();
  }
  for (let ft = 0; ft <= state.dimensions.lengthFt; ft += GRID_FT) {
    const y = PAD + ft * sc;
    ctx.beginPath();
    ctx.moveTo(PAD, y);
    ctx.lineTo(PAD + wPx, y);
    ctx.stroke();
  }

  // Outdoor deck / patio
  if (state.deck?.hasDeck) {
    const dx = PAD + state.deck.xFt * sc;
    const dy = PAD + state.deck.yFt * sc;
    const dw = state.deck.wFt * sc;
    const dh = state.deck.hFt * sc;

    ctx.fillStyle = "#f3f4f6";
    ctx.fillRect(dx, dy, dw, dh);
    ctx.strokeStyle = "#9ca3af";
    ctx.lineWidth = 1;
    for (let px = dx + 12; px < dx + dw; px += 12) {
      ctx.beginPath();
      ctx.moveTo(px, dy);
      ctx.lineTo(px, dy + dh);
      ctx.stroke();
    }
  }

  // Room labels & areas
  state.rooms.forEach((r) => {
    const rx = PAD + r.xFt * sc;
    const ry = PAD + r.yFt * sc;
    const rw = r.wFt * sc;
    const isSel = isSelected("rooms", r.id);

    if (isSel) {
      ctx.save();
      ctx.strokeStyle = "#2563eb";
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(rx, ry, rw, r.hFt * sc);
      ctx.restore();
    }

    const cx = rx + rw / 2;
    const topY = ry + 14;
    const drewTitle = drawNonOverlappingText(
      r.label,
      cx,
      topY,
      "700 10px system-ui, sans-serif",
      "#374151",
      placedRects,
      "center",
      true
    );
    if (drewTitle && r.areaText) {
      drawNonOverlappingText(
        r.areaText,
        cx,
        topY + 12,
        "500 9px system-ui, sans-serif",
        "#6b7280",
        placedRects,
        "center",
        true
      );
    }
  });

  // Furniture & features
  state.furniture.forEach((f) => {
    const x = PAD + f.xFt * sc;
    const y = PAD + f.yFt * sc;
    const w = f.wFt * sc;
    const h = f.hFt * sc;
    const isSel = isSelected("furniture", f.id);
    const rad = ((f.rotationDeg || 0) * Math.PI) / 180;
    const displayName = f.name || f.kind;

    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(rad);

    if (f.kind === "Swimming Pool") {
      ctx.fillStyle = "#bae6fd";
      ctx.strokeStyle = "#0284c7";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h / 2, w, h, 8);
      ctx.fill();
      ctx.stroke();
    } else if (f.kind === "Under Water Tank") {
      ctx.fillStyle = "#e0f2fe";
      ctx.strokeStyle = "#0369a1";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 3]);
      ctx.strokeRect(-w / 2, -h / 2, w, h);
      ctx.setLineDash([]);
      ctx.fillRect(-w / 2 + 2, -h / 2 + 2, w - 4, h - 4);
    } else if (f.kind === "Spa / Hot Tub") {
      ctx.fillStyle = "#dbeafe";
      ctx.strokeStyle = "#374151";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h / 2, w, h, 14);
      ctx.fill();
      ctx.stroke();
    } else if (f.kind === "Plant") {
      ctx.fillStyle = "#4d7c0f";
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(w, h) * 0.45, 0, Math.PI * 2);
      ctx.fill();
    } else if (f.kind === "TV") {
      ctx.fillStyle = "#111827";
      ctx.fillRect(-w / 2, -h / 2, w, h);
    } else if (f.kind === "Fan") {
      ctx.strokeStyle = "#374151";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(w, h) * 0.42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-w * 0.35, 0);
      ctx.lineTo(w * 0.35, 0);
      ctx.moveTo(0, -h * 0.35);
      ctx.lineTo(0, h * 0.35);
      ctx.stroke();
    } else if (f.kind === "AC") {
      ctx.fillStyle = "#f8fafc";
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 1.4;
      ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.strokeRect(-w / 2, -h / 2, w, h);
    } else if (f.kind === "Dining Table") {
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#374151";
      ctx.lineWidth = 1.3;
      ctx.fillRect(-w * 0.35, -h * 0.3, w * 0.7, h * 0.6);
      ctx.strokeRect(-w * 0.35, -h * 0.3, w * 0.7, h * 0.6);
      ctx.fillStyle = "#d1d5db";
      for (let i = 0; i < 3; i++) {
        const cx = w * (-0.25 + i * 0.25) - 6;
        ctx.fillRect(cx, -h / 2 + 2, 12, 6);
        ctx.fillRect(cx, h / 2 - 8, 12, 6);
      }
    } else if (f.kind === "Closet / Wardrobe") {
      ctx.fillStyle = "#f9fafb";
      ctx.strokeStyle = "#4b5563";
      ctx.lineWidth = 1.2;
      ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.strokeRect(-w / 2, -h / 2, w, h);
    } else {
      ctx.fillStyle = "#f3f4f6";
      ctx.strokeStyle = "#374151";
      ctx.lineWidth = 1.3;
      ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.strokeRect(-w / 2, -h / 2, w, h);
    }

    if (isSel) {
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(-w / 2 - 2, -h / 2 - 2, w + 4, h + 4);
    }
    ctx.restore();

    if (f.kind !== "Plant") {
      drawNonOverlappingText(
        displayName,
        x + w / 2,
        y + h / 2 + 3,
        "600 9px system-ui, sans-serif",
        "#1f2937",
        placedRects,
        "center",
        true
      );
    }
  });

  // Structural elements (walls, dashed wall niches, doors, windows, columns)
  state.elements.forEach((el) => {
    const x = PAD + el.xFt * sc;
    const y = PAD + el.yFt * sc;
    const w = Math.max(5, el.wFt * sc);
    const h = Math.max(5, el.hFt * sc);
    const isSel = isSelected("elements", el.id);

    ctx.save();
    if (el.type === "niche") {
      ctx.fillStyle = "rgba(245, 158, 11, 0.14)";
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = "#374151";
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      ctx.strokeRect(x, y, w, h);
      ctx.setLineDash([]);

      drawNonOverlappingText(
        el.label || "Wall Niche",
        x + w / 2,
        y - 4,
        "600 8.5px system-ui, sans-serif",
        "#78350f",
        placedRects,
        "center",
        true
      );
    } else if (el.type === "wall") {
      ctx.fillStyle = "#1f2937";
      ctx.fillRect(x, y, w, h);

      if (state.finishes.showWallDims !== false) {
        const wLen = getWallLengthFt(el);
        const wHt = el.heightFt || state.dimensions.wallHeightFt;
        const dimLabel = `${wLen}ft × ${wHt}ft H`;
        const isHorizontal = el.wFt >= el.hFt;
        const lx = isHorizontal ? x + w / 2 : x + w + 5;
        const ly = isHorizontal ? Math.max(PAD - 3, y - 4) : y + h / 2 + 3;
        drawNonOverlappingText(
          dimLabel,
          lx,
          ly,
          "600 8.5px system-ui, sans-serif",
          "#0f172a",
          placedRects,
          isHorizontal ? "center" : "left",
          true
        );
      }
    } else if (el.type === "door") {
      ctx.fillStyle = "#d97706";
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = "#6b7280";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.arc(x, y + h, Math.max(w, h), -Math.PI / 2, 0);
      ctx.stroke();
    } else if (el.type === "window") {
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#111827";
      ctx.lineWidth = 1.5;
      ctx.fillRect(x, y, w, h);
      ctx.strokeRect(x, y, w, h);
    } else {
      ctx.fillStyle = "#374151";
      ctx.fillRect(x, y, w, h);
    }

    if (isSel) {
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(x - 2, y - 2, w + 4, h + 4);
    }
    ctx.restore();
  });

  // Electrical points
  if (state.finishes.showElectrical) {
    state.electrical.forEach((pt) => {
      const cx = PAD + pt.xFt * sc;
      const cy = PAD + pt.yFt * sc;
      const isSel = isSelected("electrical", pt.id);

      ctx.save();
      if (pt.kind === "Junction Box") {
        ctx.fillStyle = "#fef08a";
        ctx.strokeStyle = isSel ? "#ef4444" : "#111827";
        ctx.lineWidth = isSel ? 2.4 : 1.5;
        ctx.fillRect(cx - 6, cy - 6, 12, 12);
        ctx.strokeRect(cx - 6, cy - 6, 12, 12);
      } else if (pt.kind === "Socket") {
        ctx.beginPath();
        ctx.arc(cx, cy, 6, 0, Math.PI * 2);
        ctx.fillStyle = "#fef9c3";
        ctx.fill();
        ctx.lineWidth = isSel ? 2.4 : 1.5;
        ctx.strokeStyle = isSel ? "#ef4444" : "#111827";
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - 2, cy - 3);
        ctx.lineTo(cx - 2, cy + 3);
        ctx.moveTo(cx + 2, cy - 3);
        ctx.lineTo(cx + 2, cy + 3);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = "#facc15";
        ctx.fill();
        ctx.lineWidth = isSel ? 2.4 : 1.5;
        ctx.strokeStyle = isSel ? "#ef4444" : "#111827";
        ctx.stroke();
      }
      ctx.restore();

      drawNonOverlappingText(
        pt.kind,
        cx + 9,
        cy + 3,
        "600 9px system-ui, sans-serif",
        "#111827",
        placedRects,
        "left",
        true
      );
    });
  }

  // Presentation Arrows
  state.arrows.forEach((ar) => {
    const x1 = PAD + ar.xFt * sc;
    const y1 = PAD + ar.yFt * sc;
    const x2 = PAD + (ar.xFt + ar.wFt) * sc;
    const y2 = PAD + (ar.yFt + ar.hFt) * sc;
    const isSel = isSelected("arrows", ar.id);

    ctx.save();
    ctx.strokeStyle = isSel ? "#ef4444" : "#b45309";
    ctx.fillStyle = isSel ? "#ef4444" : "#b45309";
    ctx.lineWidth = 2;

    if (ar.style === "callout") {
      const midX = x2;
      const midY = y1;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(midX, midY);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      drawArrowHead(x1, y1, midX, midY, 8);
    } else {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      drawArrowHead(x1, y1, x2, y2, 8);
      if (ar.style === "double") {
        drawArrowHead(x2, y2, x1, y1, 8);
      }
    }

    if (ar.label) {
      drawNonOverlappingText(
        ar.label,
        (x1 + x2) / 2,
        Math.min(y1, y2) - 6,
        "600 9.5px system-ui, sans-serif",
        "#78350f",
        placedRects,
        "center",
        true
      );
    }
    ctx.restore();
  });

  // Freely Movable Text Boxes
  state.textBoxes.forEach((tb) => {
    const tx = PAD + tb.xFt * sc;
    const ty = PAD + tb.yFt * sc;
    const isSel = isSelected("textBoxes", tb.id);

    ctx.save();
    ctx.font = "600 11px system-ui, sans-serif";
    const textW = Math.max(52, ctx.measureText(tb.text || "Note").width + 12);
    const textH = 20;

    ctx.fillStyle = "#fffbeb";
    ctx.fillRect(tx, ty, textW, textH);
    ctx.strokeStyle = isSel ? "#ef4444" : "#f59e0b";
    ctx.lineWidth = isSel ? 2 : 1.2;
    ctx.strokeRect(tx, ty, textW, textH);

    ctx.fillStyle = "#111827";
    ctx.fillText(tb.text || "Note", tx + 6, ty + 14);
    ctx.restore();
  });

  // Marquee Multi-Select Box
  if (marqueeSelect) {
    const mx = PAD + Math.min(marqueeSelect.startX, marqueeSelect.curX) * sc;
    const my = PAD + Math.min(marqueeSelect.startY, marqueeSelect.curY) * sc;
    const mw = Math.abs(marqueeSelect.curX - marqueeSelect.startX) * sc;
    const mh = Math.abs(marqueeSelect.curY - marqueeSelect.startY) * sc;

    ctx.save();
    ctx.fillStyle = "rgba(37, 99, 235, 0.12)";
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 3]);
    ctx.fillRect(mx, my, mw, mh);
    ctx.strokeRect(mx, my, mw, mh);
    ctx.restore();
  }
}

function drawArrowHead(fromX, fromY, toX, toY, headLen) {
  const angle = Math.atan2(toY - fromY, toX - fromX);
  ctx.beginPath();
  ctx.moveTo(toX, toY);
  ctx.lineTo(toX - headLen * Math.cos(angle - Math.PI / 6), toY - headLen * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(toX - headLen * Math.cos(angle + Math.PI / 6), toY - headLen * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
}

function canvasToFt(evt) {
  const sc = currentScale();
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    xFt: ((evt.clientX - rect.left) * scaleX - PAD) / sc,
    yFt: ((evt.clientY - rect.top) * scaleY - PAD) / sc,
  };
}

function hitTest(xFt, yFt) {
  for (const tb of [...state.textBoxes].reverse()) {
    if (xFt >= tb.xFt && xFt <= tb.xFt + 5 && yFt >= tb.yFt && yFt <= tb.yFt + 1.5) {
      return { list: "textBoxes", id: tb.id, item: tb };
    }
  }
  for (const ar of [...state.arrows].reverse()) {
    const minX = Math.min(ar.xFt, ar.xFt + ar.wFt) - 0.6;
    const maxX = Math.max(ar.xFt, ar.xFt + ar.wFt) + 0.6;
    const minY = Math.min(ar.yFt, ar.yFt + ar.hFt) - 0.6;
    const maxY = Math.max(ar.yFt, ar.yFt + ar.hFt) + 0.6;
    if (xFt >= minX && xFt <= maxX && yFt >= minY && yFt <= maxY) {
      return { list: "arrows", id: ar.id, item: ar };
    }
  }
  for (const pt of [...state.electrical].reverse()) {
    if (Math.hypot(pt.xFt - xFt, pt.yFt - yFt) <= 1.1) {
      return { list: "electrical", id: pt.id, item: pt };
    }
  }
  for (const f of [...state.furniture].reverse()) {
    if (xFt >= f.xFt && xFt <= f.xFt + f.wFt && yFt >= f.yFt && yFt <= f.yFt + f.hFt) {
      return { list: "furniture", id: f.id, item: f };
    }
  }
  for (const el of [...state.elements].reverse()) {
    if (
      xFt >= el.xFt - 0.4 &&
      xFt <= el.xFt + el.wFt + 0.4 &&
      yFt >= el.yFt - 0.4 &&
      yFt <= el.yFt + el.hFt + 0.4
    ) {
      return { list: "elements", id: el.id, item: el };
    }
  }
  for (const r of [...state.rooms].reverse()) {
    if (xFt >= r.xFt && xFt <= r.xFt + r.wFt && yFt >= r.yFt && yFt <= r.yFt + r.hFt) {
      return { list: "rooms", id: r.id, item: r };
    }
  }
  return null;
}

function collectItemsInRect(minX, minY, maxX, maxY) {
  const found = [];
  const checkBox = (list, item, w = 1, h = 1) => {
    const ix1 = item.xFt;
    const iy1 = item.yFt;
    const ix2 = item.xFt + (item.wFt ?? w);
    const iy2 = item.yFt + (item.hFt ?? h);
    if (ix1 <= maxX && ix2 >= minX && iy1 <= maxY && iy2 >= minY) {
      found.push({ list, id: item.id });
    }
  };
  state.elements.forEach((e) => checkBox("elements", e));
  state.furniture.forEach((f) => checkBox("furniture", f));
  state.rooms.forEach((r) => checkBox("rooms", r));
  state.electrical.forEach((p) => checkBox("electrical", p, 0.5, 0.5));
  state.textBoxes.forEach((t) => checkBox("textBoxes", t, 3, 1));
  state.arrows.forEach((a) => checkBox("arrows", a));
  return found;
}

// ---------------- MOUSE INTERACTION ----------------
canvas.addEventListener("mousedown", (evt) => {
  shiftSnapping = evt.shiftKey;
  updateSnapIndicator();

  const { xFt, yFt } = canvasToFt(evt);
  const hit = hitTest(xFt, yFt);

  if (activeTool === "erase") {
    if (hit) {
      state[hit.list] = state[hit.list].filter((i) => i.id !== hit.id);
      selectedItems = selectedItems.filter((s) => s.id !== hit.id);
      saveState();
    }
    return;
  }

  if (activeTool === "select") {
    if (hit) {
      const toggleMulti = evt.ctrlKey || evt.metaKey || evt.shiftKey;
      if (toggleMulti) {
        if (isSelected(hit.list, hit.id)) {
          selectedItems = selectedItems.filter((s) => !(s.list === hit.list && s.id === hit.id));
        } else {
          selectedItems.push({ list: hit.list, id: hit.id });
        }
      } else if (!isSelected(hit.list, hit.id)) {
        selectedItems = [{ list: hit.list, id: hit.id }];
      }

      const startCoords = {};
      selectedItems.forEach((ref) => {
        const it = getItemByRef(ref);
        if (it) startCoords[`${ref.list}:${ref.id}`] = { xFt: it.xFt, yFt: it.yFt };
      });
      dragMove = { originX: xFt, originY: yFt, startCoords };
    } else {
      if (!evt.ctrlKey && !evt.metaKey) {
        selectedItems = [];
      }
      marqueeSelect = { startX: xFt, startY: yFt, curX: xFt, curY: yFt };
    }
    syncUI();
    render2D();
    return;
  }

  const startX = clampFt(positionCoord(xFt, evt.shiftKey), state.dimensions.widthFt, 0.5);
  const startY = clampFt(positionCoord(yFt, evt.shiftKey), state.dimensions.lengthFt, 0.5);
  const id = `${activeTool}_${Date.now()}`;
  const currentWallHt = Number(wallHeightInput.value) || state.dimensions.wallHeightFt;

  if (activeTool === "electrical") {
    const kind = itemSubTypeSelect.value;
    state.electrical.push({
      id,
      kind,
      xFt: clampFt(positionCoord(xFt, evt.shiftKey), state.dimensions.widthFt),
      yFt: clampFt(positionCoord(yFt, evt.shiftKey), state.dimensions.lengthFt),
    });
    selectedItems = [{ list: "electrical", id }];
    saveState();
    return;
  }

  if (activeTool === "textbox") {
    state.textBoxes.push({
      id,
      text: "Note / Label",
      xFt: clampFt(positionCoord(xFt, evt.shiftKey), state.dimensions.widthFt, 4),
      yFt: clampFt(positionCoord(yFt, evt.shiftKey), state.dimensions.lengthFt, 1),
    });
    selectedItems = [{ list: "textBoxes", id }];
    saveState();
    return;
  }

  if (activeTool === "arrow") {
    const style = itemSubTypeSelect.value || "single";
    state.arrows.push({
      id,
      style,
      label: "",
      xFt: startX,
      yFt: startY,
      wFt: 4,
      hFt: 0,
    });
    selectedItems = [{ list: "arrows", id }];
    drawCreation = { list: "arrows", id, startX, startY, mode: "arrow" };
    syncUI();
    render2D();
    return;
  }

  if (activeTool === "wall" || activeTool === "niche") {
    state.elements.push({
      id,
      type: activeTool,
      label: activeTool === "niche" ? "Wall Niche" : "Custom Wall",
      xFt: startX,
      yFt: startY,
      wFt: 3,
      hFt: activeTool === "niche" ? 0.85 : 0.65,
      heightFt: currentWallHt,
      rotationDeg: 0,
    });
    selectedItems = [{ list: "elements", id }];
    drawCreation = { list: "elements", id, startX, startY, mode: activeTool };
  } else if (activeTool === "door" || activeTool === "window") {
    state.elements.push({
      id,
      type: activeTool,
      xFt: startX,
      yFt: startY,
      wFt: 2.8,
      hFt: 0.65,
      rotationDeg: 0,
    });
    selectedItems = [{ list: "elements", id }];
    drawCreation = { list: "elements", id, startX, startY, mode: "opening" };
  } else if (activeTool === "column") {
    state.elements.push({
      id,
      type: "column",
      xFt: startX,
      yFt: startY,
      wFt: 1,
      hFt: 1,
      rotationDeg: 0,
    });
    selectedItems = [{ list: "elements", id }];
    drawCreation = { list: "elements", id, startX, startY, mode: "box" };
  } else if (activeTool === "room") {
    state.rooms.push({
      id,
      label: "NEW ROOM",
      areaText: "64 sq.ft",
      xFt: startX,
      yFt: startY,
      wFt: 8,
      hFt: 8,
    });
    selectedItems = [{ list: "rooms", id }];
    drawCreation = { list: "rooms", id, startX, startY, mode: "box" };
  } else if (activeTool === "furniture") {
    const kind = itemSubTypeSelect.value;
    const defaultsByKind = {
      "Swimming Pool": { w: 10, h: 6 },
      "Under Water Tank": { w: 4.5, h: 4.5 },
      TV: { w: 4.2, h: 0.8 },
      Fan: { w: 2.5, h: 2.5 },
      AC: { w: 3.2, h: 1.2 },
    };
    const sz = defaultsByKind[kind] || { w: 4, h: 3.5 };
    state.furniture.push({
      id,
      kind,
      name: kind,
      xFt: startX,
      yFt: startY,
      wFt: sz.w,
      hFt: sz.h,
      rotationDeg: 0,
    });
    selectedItems = [{ list: "furniture", id }];
    drawCreation = { list: "furniture", id, startX, startY, mode: "box" };
  }

  syncUI();
  render2D();
});

canvas.addEventListener("mousemove", (evt) => {
  shiftSnapping = evt.shiftKey;
  updateSnapIndicator();

  const { xFt, yFt } = canvasToFt(evt);

  if (marqueeSelect) {
    marqueeSelect.curX = xFt;
    marqueeSelect.curY = yFt;
    render2D();
    return;
  }

  if (drawCreation) {
    const item = state[drawCreation.list]?.find((i) => i.id === drawCreation.id);
    if (!item) return;

    const curX = clampFt(positionCoord(xFt, evt.shiftKey), state.dimensions.widthFt);
    const curY = clampFt(positionCoord(yFt, evt.shiftKey), state.dimensions.lengthFt);
    const dx = curX - drawCreation.startX;
    const dy = curY - drawCreation.startY;

    if (drawCreation.mode === "arrow") {
      item.wFt = Number(dx.toFixed(1));
      item.hFt = Number(dy.toFixed(1));
    } else if (drawCreation.mode === "wall" || drawCreation.mode === "niche" || drawCreation.mode === "opening") {
      const thick = drawCreation.mode === "niche" ? 0.85 : 0.65;
      if (Math.abs(dx) >= Math.abs(dy)) {
        item.xFt = Number(Math.min(drawCreation.startX, curX).toFixed(1));
        item.yFt = Number(drawCreation.startY.toFixed(1));
        item.wFt = Number(Math.max(1.5, Math.abs(dx)).toFixed(1));
        item.hFt = thick;
      } else {
        item.xFt = Number(drawCreation.startX.toFixed(1));
        item.yFt = Number(Math.min(drawCreation.startY, curY).toFixed(1));
        item.wFt = thick;
        item.hFt = Number(Math.max(1.5, Math.abs(dy)).toFixed(1));
      }
    } else {
      item.xFt = Number(Math.min(drawCreation.startX, curX).toFixed(1));
      item.yFt = Number(Math.min(drawCreation.startY, curY).toFixed(1));
      item.wFt = Number(Math.max(0.8, Math.abs(dx)).toFixed(1));
      item.hFt = Number(Math.max(0.8, Math.abs(dy)).toFixed(1));
      if (drawCreation.list === "rooms") {
        item.areaText = `${Math.round(item.wFt * item.hFt)} sq.ft`;
      }
    }

    syncUI();
    render2D();
    return;
  }

  if (dragMove && selectedItems.length) {
    const deltaX = xFt - dragMove.originX;
    const deltaY = yFt - dragMove.originY;

    selectedItems.forEach((ref) => {
      const item = getItemByRef(ref);
      const base = dragMove.startCoords[`${ref.list}:${ref.id}`];
      if (!item || !base) return;

      item.xFt = clampFt(positionCoord(base.xFt + deltaX, evt.shiftKey), state.dimensions.widthFt, item.wFt || 0);
      item.yFt = clampFt(positionCoord(base.yFt + deltaY, evt.shiftKey), state.dimensions.lengthFt, item.hFt || 0);
    });

    render2D();
    syncUI();
  }
});

window.addEventListener("mouseup", () => {
  if (marqueeSelect) {
    const minX = Math.min(marqueeSelect.startX, marqueeSelect.curX);
    const maxX = Math.max(marqueeSelect.startX, marqueeSelect.curX);
    const minY = Math.min(marqueeSelect.startY, marqueeSelect.curY);
    const maxY = Math.max(marqueeSelect.startY, marqueeSelect.curY);
    if (Math.hypot(maxX - minX, maxY - minY) > 0.3) {
      const boxed = collectItemsInRect(minX, minY, maxX, maxY);
      const merged = [...selectedItems];
      boxed.forEach((b) => {
        if (!merged.some((m) => m.list === b.list && m.id === b.id)) merged.push(b);
      });
      selectedItems = merged;
    }
    marqueeSelect = null;
    syncUI();
    render2D();
    return;
  }

  if (drawCreation) {
    drawCreation = null;
    saveState();
    return;
  }
  if (dragMove) {
    dragMove = null;
    saveState();
  }
});

// ---------------- ZOOM BAR CONTROLS ----------------
zoomSlider.addEventListener("input", () => setZoom(Number(zoomSlider.value) / 100));
zoomInBtn.addEventListener("click", () => setZoom(zoomFactor + 0.1));
zoomOutBtn.addEventListener("click", () => setZoom(zoomFactor - 0.1));
zoomResetBtn.addEventListener("click", () => setZoom(1.0));

// ---------------- RIGHT-PANEL INSPECTOR ----------------
propNameInput.addEventListener("input", () => {
  const item = getSingleSelectedItem();
  const ref = selectedItems[0];
  if (!item || !ref) return;
  const val = propNameInput.value;

  if (ref.list === "furniture") {
    item.name = val.trim() || item.kind;
  } else if (ref.list === "rooms") {
    item.label = val.toUpperCase();
  } else if (item.type === "wall" || item.type === "niche") {
    item.label = val;
  } else if (ref.list === "textBoxes") {
    item.text = val;
  } else if (ref.list === "arrows") {
    item.label = val;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  render2D();
});

propArrowStyleSelect.addEventListener("change", () => {
  const item = getSingleSelectedItem();
  if (!item) return;
  item.style = propArrowStyleSelect.value;
  saveState();
});

propLengthInput.addEventListener("change", () => {
  const item = getSingleSelectedItem();
  if (!item || item.wFt === undefined) return;
  item.wFt = Math.max(0.2, Math.min(state.dimensions.widthFt, Number(propLengthInput.value) || item.wFt));
  if (selectedItems[0]?.list === "rooms") {
    item.areaText = `${Math.round(item.wFt * item.hFt)} sq.ft`;
  }
  saveState();
});

propWidthInput.addEventListener("change", () => {
  const item = getSingleSelectedItem();
  if (!item || item.hFt === undefined) return;
  item.hFt = Math.max(0.2, Math.min(state.dimensions.lengthFt, Number(propWidthInput.value) || item.hFt));
  if (selectedItems[0]?.list === "rooms") {
    item.areaText = `${Math.round(item.wFt * item.hFt)} sq.ft`;
  }
  saveState();
});

propHeightInput.addEventListener("change", () => {
  const item = getSingleSelectedItem();
  if (!item || item.type !== "wall") return;
  item.heightFt = Math.max(3, Math.min(24, Number(propHeightInput.value) || state.dimensions.wallHeightFt));
  saveState();
});

propRotationInput.addEventListener("change", () => {
  const item = getSingleSelectedItem();
  if (!item || item.wFt === undefined) return;
  item.rotationDeg = (((Number(propRotationInput.value) || 0) % 360) + 360) % 360;
  saveState();
});

propXInput.addEventListener("change", () => {
  const item = getSingleSelectedItem();
  if (!item) return;
  item.xFt = clampFt(Number(propXInput.value) || 0, state.dimensions.widthFt, item.wFt || 0);
  saveState();
});

propYInput.addEventListener("change", () => {
  const item = getSingleSelectedItem();
  if (!item) return;
  item.yFt = clampFt(Number(propYInput.value) || 0, state.dimensions.lengthFt, item.hFt || 0);
  saveState();
});

document.getElementById("rotateCwBtn").addEventListener("click", () => rotateSelectedBy(90));
document.getElementById("rotateCcwBtn").addEventListener("click", () => rotateSelectedBy(-90));
document.getElementById("multiRotateCwBtn").addEventListener("click", () => rotateSelectedBy(90));
document.getElementById("multiRotateCcwBtn").addEventListener("click", () => rotateSelectedBy(-90));
document.getElementById("deleteSelectedBtn").addEventListener("click", deleteSelected);
document.getElementById("multiDeleteBtn").addEventListener("click", deleteSelected);

// ---------------- KEYBOARD SHORTCUTS ----------------
window.addEventListener("keydown", (e) => {
  if (e.key === "Shift") {
    shiftSnapping = true;
    updateSnapIndicator();
  }

  const tag = document.activeElement?.tagName;
  const isTyping = tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA";

  if (!isTyping) {
    if (e.key === "Delete" || e.key === "Backspace") {
      if (selectedItems.length) {
        e.preventDefault();
        deleteSelected();
      }
    } else if (e.key === "r" || e.key === "R") {
      rotateSelectedBy(e.shiftKey ? -90 : 90);
    }
  }

  pressedKeys.add(e.code);
});

window.addEventListener("keyup", (e) => {
  if (e.key === "Shift") {
    shiftSnapping = false;
    updateSnapIndicator();
  }
  pressedKeys.delete(e.code);
});

// ---------------- PRESETS & LEFT CONTROLS ----------------
layoutPresetSelect.addEventListener("change", () => {
  const key = layoutPresetSelect.value;
  if (key === "custom") {
    state.preset = "custom";
    syncUI();
    return;
  }
  state = buildPresetDesign(key);
  selectedItems = [];
  saveState();
});

document.getElementById("applySizeBtn").addEventListener("click", () => {
  const w = Math.max(16, Math.min(120, Number(plotWidthInput.value) || 48));
  const l = Math.max(16, Math.min(120, Number(plotLengthInput.value) || 26));
  const h = Math.max(7, Math.min(18, Number(wallHeightInput.value) || 10));
  const chosenKey = layoutPresetSelect.value;

  if (chosenKey !== "custom" && PRESET_META[chosenKey]?.widthFt === w && PRESET_META[chosenKey]?.lengthFt === l) {
    state = buildPresetDesign(chosenKey);
    state.dimensions.wallHeightFt = h;
    state.elements.forEach((el) => {
      if (el.type === "wall") el.heightFt = h;
    });
  } else {
    state = buildPresetDesign("custom", w, l, h);
  }
  selectedItems = [];
  saveState();
});

wallHeightInput.addEventListener("change", () => {
  const h = Math.max(7, Math.min(18, Number(wallHeightInput.value) || 10));
  state.dimensions.wallHeightFt = h;
  state.elements.forEach((el) => {
    if (el.type === "wall") el.heightFt = h;
  });
  saveState();
});

showWallDimsToggle.addEventListener("change", () => {
  state.finishes.showWallDims = showWallDimsToggle.checked;
  saveState();
});

titleInput.addEventListener("input", () => {
  state.title = titleInput.value.trim() || "Untitled Blueprint";
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
});

document.querySelectorAll(".tool-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeTool = btn.dataset.tool;
    document.querySelectorAll(".tool-btn").forEach((b) => b.classList.toggle("active", b === btn));

    if (activeTool === "furniture") {
      subTypeBox.classList.remove("hidden");
      subTypeLabel.textContent = "Furniture / Feature Type";
      itemSubTypeSelect.innerHTML = `
        <option value="Sectional Sofa">Sectional Sofa</option>
        <option value="Lounge Sofa">Lounge Sofa</option>
        <option value="Dining Table">Dining Table</option>
        <option value="Double Bed">Double Bed</option>
        <option value="Single Bed">Single Bed</option>
        <option value="Kitchen Counter">Kitchen Counter</option>
        <option value="Closet / Wardrobe">Closet / Wardrobe</option>
        <option value="Spa / Hot Tub">Spa / Hot Tub</option>
        <option value="Swimming Pool">Swimming Pool</option>
        <option value="Under Water Tank">Under Water Tank</option>
        <option value="TV">TV</option>
        <option value="Fan">Fan</option>
        <option value="AC">AC</option>
        <option value="Plant">Plant</option>
      `;
    } else if (activeTool === "electrical") {
      subTypeBox.classList.remove("hidden");
      subTypeLabel.textContent = "Electrical Point Type";
      itemSubTypeSelect.innerHTML = `
        <option value="Ceiling Light">Ceiling Light</option>
        <option value="Ceiling Fan">Ceiling Fan</option>
        <option value="Switch Board">Switch Board</option>
        <option value="Socket">Socket</option>
        <option value="Junction Box">Junction Box</option>
      `;
    } else if (activeTool === "arrow") {
      subTypeBox.classList.remove("hidden");
      subTypeLabel.textContent = "Arrow Style";
      itemSubTypeSelect.innerHTML = `
        <option value="single">Single Arrow (→)</option>
        <option value="double">Double-Headed Arrow (↔)</option>
        <option value="callout">Callout Leader Arrow</option>
      `;
    } else {
      subTypeBox.classList.add("hidden");
    }
  });
});

document.getElementById("undoBtn").addEventListener("click", () => {
  if (!historyStack.length) return;
  state = withDefaults(JSON.parse(historyStack.pop()));
  selectedItems = [];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  syncUI();
  render2D();
  if (!view3D.classList.contains("hidden")) rebuild3DScene();
});

document.getElementById("resetPresetBtn").addEventListener("click", () => {
  const key = state.preset && state.preset !== "custom" ? state.preset : "ref_48x26";
  state = buildPresetDesign(key, state.dimensions.widthFt, state.dimensions.lengthFt, state.dimensions.wallHeightFt);
  selectedItems = [];
  saveState();
});

wallColorSelect.addEventListener("change", () => {
  state.finishes.wallColor = wallColorSelect.value;
  saveState();
});

floorTileSelect.addEventListener("change", () => {
  state.finishes.floorTile = floorTileSelect.value;
  saveState();
});

showElectricalToggle.addEventListener("change", () => {
  state.finishes.showElectrical = showElectricalToggle.checked;
  saveState();
});

// ---------------- EXPORT ----------------
document.getElementById("exportPngBtn").addEventListener("click", () => {
  render2D();
  const slug = (state.title || "blueprint").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const link = document.createElement("a");
  link.download = `${slug}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
  showExportMsg(`Exported ${slug}.png`);
});

document.getElementById("exportJsonBtn").addEventListener("click", () => {
  const slug = (state.title || "blueprint").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const wallSchedule = state.elements
    .filter((e) => e.type === "wall")
    .map((w) => ({
      id: w.id,
      label: w.label || "Wall",
      lengthFt: getWallLengthFt(w),
      heightFt: w.heightFt || state.dimensions.wallHeightFt,
      rotationDeg: w.rotationDeg || 0,
    }));
  const payload = { ...state, wallSchedule, exportedAt: new Date().toISOString() };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.download = `${slug}.json`;
  link.href = url;
  link.click();
  URL.revokeObjectURL(url);
  showExportMsg(`Exported ${slug}.json`);
});

// ---------------- REALISTIC 3D PREVIEW ----------------
let scene, camera, renderer, controls, roomGroup;
let walkthroughMode = false;
const pressedKeys = new Set();

function makeOakTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const g = c.getContext("2d");
  g.fillStyle = "#c99e67";
  g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 16) {
    g.fillStyle = y % 32 === 0 ? "rgba(120, 72, 24, 0.14)" : "rgba(255, 240, 210, 0.14)";
    g.fillRect(0, y, 512, 7);
    g.fillStyle = "rgba(85, 48, 18, 0.24)";
    g.fillRect(0, y + 15, 512, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  return tex;
}

const oakTexture = makeOakTexture();

function init3D() {
  const container = document.getElementById("threeContainer");
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xe5e7eb);

  camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / Math.max(320, container.clientHeight),
    0.1,
    300
  );
  camera.position.set(state.dimensions.widthFt * 0.5, 34, state.dimensions.lengthFt * 1.45);

  renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(container.clientWidth, Math.max(320, container.clientHeight));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.innerHTML = "";
  container.appendChild(renderer.domElement);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.target.set(state.dimensions.widthFt * 0.5, 1, state.dimensions.lengthFt * 0.48);
  controls.update();

  const ambient = new THREE.AmbientLight(0xffffff, 0.78);
  scene.add(ambient);

  const sun = new THREE.DirectionalLight(0xfffbeb, 1.25);
  sun.position.set(22, 46, 26);
  sun.castShadow = true;
  sun.shadow.mapSize.width = 2048;
  sun.shadow.mapSize.height = 2048;
  sun.shadow.camera.near = 5;
  sun.shadow.camera.far = 140;
  const d = 45;
  sun.shadow.camera.left = -d;
  sun.shadow.camera.right = d;
  sun.shadow.camera.top = d;
  sun.shadow.camera.bottom = -d;
  scene.add(sun);

  roomGroup = new THREE.Group();
  scene.add(roomGroup);
  rebuild3DScene();

  window.addEventListener("resize", () => {
    if (view3D.classList.contains("hidden")) return;
    camera.aspect = container.clientWidth / Math.max(320, container.clientHeight);
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, Math.max(320, container.clientHeight));
  });

  const animate = () => {
    requestAnimationFrame(animate);
    updateWalkthroughMovement();
    controls.update();
    renderer.render(scene, camera);
  };
  animate();
}

function getFloorMat() {
  if (state.finishes.floorTile === "marble") {
    return new THREE.MeshStandardMaterial({ color: 0xf3f4f6, roughness: 0.2, metalness: 0.08 });
  }
  if (state.finishes.floorTile === "vitrified") {
    return new THREE.MeshStandardMaterial({ color: 0xe5e7eb, roughness: 0.45 });
  }
  return new THREE.MeshStandardMaterial({ map: oakTexture, roughness: 0.62 });
}

function rebuild3DScene() {
  if (!roomGroup) return;
  while (roomGroup.children.length > 0) {
    roomGroup.remove(roomGroup.children[0]);
  }

  const { widthFt, lengthFt, wallHeightFt } = state.dimensions;

  const slab = new THREE.Mesh(new THREE.BoxGeometry(widthFt, 0.5, lengthFt), getFloorMat());
  slab.position.set(widthFt / 2, -0.25, lengthFt / 2);
  slab.receiveShadow = true;
  roomGroup.add(slab);

  if (state.deck?.hasDeck) {
    const deckMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.75 });
    const deckMesh = new THREE.Mesh(
      new THREE.BoxGeometry(state.deck.wFt, 0.35, state.deck.hFt),
      deckMat
    );
    deckMesh.position.set(
      state.deck.xFt + state.deck.wFt / 2,
      -0.08,
      state.deck.yFt + state.deck.hFt / 2
    );
    deckMesh.receiveShadow = true;
    roomGroup.add(deckMesh);
  }

  const wallMat = new THREE.MeshStandardMaterial({ color: state.finishes.wallColor, roughness: 0.78 });
  const nicheMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.35 });
  const doorMat = new THREE.MeshStandardMaterial({ color: 0x7c4a27, roughness: 0.55 });
  const winFrameMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.4 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.45,
    roughness: 0.1,
  });

  state.elements.forEach((el) => {
    const cx = el.xFt + el.wFt / 2;
    const cz = el.yFt + el.hFt / 2;
    const w = Math.max(0.45, el.wFt);
    const d = Math.max(0.45, el.hFt);

    if (el.type === "niche") {
      const niche = new THREE.Mesh(new THREE.BoxGeometry(w, 4.5, d), nicheMat);
      niche.position.set(cx, 3.2, cz);
      roomGroup.add(niche);
    } else if (el.type === "window") {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(w, 4.4, d), winFrameMat);
      frame.position.set(cx, 4.5, cz);
      frame.castShadow = true;
      roomGroup.add(frame);

      const glass = new THREE.Mesh(new THREE.BoxGeometry(w * 0.88, 3.8, d * 0.4), glassMat);
      glass.position.set(cx, 4.5, cz);
      roomGroup.add(glass);
    } else if (el.type === "door") {
      const door = new THREE.Mesh(new THREE.BoxGeometry(w, 7.2, d), doorMat);
      door.position.set(cx, 3.6, cz);
      door.castShadow = true;
      roomGroup.add(door);
    } else {
      const h = el.heightFt || wallHeightFt;
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
      wall.position.set(cx, h / 2, cz);
      wall.castShadow = true;
      wall.receiveShadow = true;
      roomGroup.add(wall);
    }
  });

  const linenMat = new THREE.MeshStandardMaterial({ color: 0xe5e7eb, roughness: 0.85 });
  const oliveMat = new THREE.MeshStandardMaterial({ color: 0x6b7c59, roughness: 0.8 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.58 });
  const counterMat = new THREE.MeshStandardMaterial({ color: 0x9ca3af, roughness: 0.45 });
  const waterMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.15 });
  const tankMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4 });
  const tvMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.3 });
  const acMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
  const foliageMat = new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.8 });

  state.furniture.forEach((f) => {
    const grp = new THREE.Group();
    grp.position.set(f.xFt + f.wFt / 2, 0, f.yFt + f.hFt / 2);
    grp.rotation.y = -((f.rotationDeg || 0) * Math.PI) / 180;

    if (f.kind === "Double Bed" || f.kind === "Single Bed") {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(f.wFt, 1.1, f.hFt), woodMat);
      frame.position.y = 0.55;
      frame.castShadow = true;
      grp.add(frame);

      const mattress = new THREE.Mesh(new THREE.BoxGeometry(f.wFt * 0.92, 0.55, f.hFt * 0.9), linenMat);
      mattress.position.y = 1.35;
      mattress.castShadow = true;
      grp.add(mattress);

      const duvet = new THREE.Mesh(new THREE.BoxGeometry(f.wFt * 0.93, 0.25, f.hFt * 0.62), oliveMat);
      duvet.position.set(0, 1.68, f.hFt * 0.12);
      duvet.castShadow = true;
      grp.add(duvet);

      const pillow = new THREE.Mesh(new THREE.BoxGeometry(f.wFt * 0.65, 0.3, f.hFt * 0.18), linenMat);
      pillow.position.set(0, 1.72, -f.hFt * 0.32);
      grp.add(pillow);
    } else if (f.kind === "Sectional Sofa" || f.kind === "Lounge Sofa") {
      const base = new THREE.Mesh(new THREE.BoxGeometry(f.wFt, 1.3, f.hFt), linenMat);
      base.position.y = 0.65;
      base.castShadow = true;
      grp.add(base);

      const back = new THREE.Mesh(new THREE.BoxGeometry(f.wFt, 1.2, Math.min(1.1, f.hFt * 0.3)), linenMat);
      back.position.set(0, 1.5, -f.hFt * 0.35);
      back.castShadow = true;
      grp.add(back);
    } else if (f.kind === "Dining Table") {
      const top = new THREE.Mesh(new THREE.BoxGeometry(f.wFt, 0.3, f.hFt), woodMat);
      top.position.y = 2.3;
      top.castShadow = true;
      grp.add(top);

      const leg = new THREE.Mesh(new THREE.BoxGeometry(f.wFt * 0.7, 2.2, f.hFt * 0.5), woodMat);
      leg.position.y = 1.1;
      grp.add(leg);
    } else if (f.kind === "Kitchen Counter") {
      const cab = new THREE.Mesh(new THREE.BoxGeometry(f.wFt, 2.8, f.hFt), counterMat);
      cab.position.y = 1.4;
      cab.castShadow = true;
      cab.receiveShadow = true;
      grp.add(cab);
    } else if (f.kind === "Swimming Pool" || f.kind === "Spa / Hot Tub") {
      const rim = new THREE.Mesh(new THREE.BoxGeometry(f.wFt, 1.2, f.hFt), linenMat);
      rim.position.y = 0.6;
      grp.add(rim);

      const water = new THREE.Mesh(new THREE.BoxGeometry(f.wFt * 0.84, 0.4, f.hFt * 0.84), waterMat);
      water.position.y = 1.05;
      grp.add(water);
    } else if (f.kind === "Under Water Tank") {
      const tank = new THREE.Mesh(new THREE.BoxGeometry(f.wFt, 0.6, f.hFt), tankMat);
      tank.position.y = 0.3;
      grp.add(tank);
    } else if (f.kind === "TV") {
      const screen = new THREE.Mesh(new THREE.BoxGeometry(f.wFt, 2.4, Math.max(0.25, f.hFt)), tvMat);
      screen.position.y = 4.2;
      grp.add(screen);
    } else if (f.kind === "AC") {
      const unit = new THREE.Mesh(new THREE.BoxGeometry(f.wFt, 1.0, Math.max(0.6, f.hFt)), acMat);
      unit.position.y = wallHeightFt - 1.6;
      grp.add(unit);
    } else if (f.kind === "Fan") {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(f.wFt, 0.14, 0.45), tvMat);
      blade.position.y = wallHeightFt - 1.2;
      grp.add(blade);
    } else if (f.kind === "Plant") {
      const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(Math.min(f.wFt, f.hFt) * 0.55, 1), foliageMat);
      crown.position.y = 1.4;
      crown.castShadow = true;
      grp.add(crown);
    } else {
      const h = f.kind === "Closet / Wardrobe" ? 6.8 : 2.2;
      const box = new THREE.Mesh(new THREE.BoxGeometry(f.wFt, h, f.hFt), woodMat);
      box.position.y = h / 2;
      box.castShadow = true;
      grp.add(box);
    }

    roomGroup.add(grp);
  });

  if (state.finishes.showElectrical) {
    const lightMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.85,
    });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x374151 });

    state.electrical.forEach((pt) => {
      const isWallPt = pt.kind === "Switch Board" || pt.kind === "Socket" || pt.kind === "Junction Box";
      const yPos = isWallPt ? 2.2 : wallHeightFt - 0.7;
      const mesh = new THREE.Mesh(
        isWallPt ? new THREE.BoxGeometry(0.55, 0.75, 0.25) : new THREE.SphereGeometry(0.55, 16, 16),
        isWallPt ? darkMetal : lightMat
      );
      mesh.position.set(pt.xFt, yPos, pt.yFt);
      roomGroup.add(mesh);

      if (pt.kind === "Ceiling Fan") {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.12, 0.45), darkMetal);
        blade.position.set(pt.xFt, wallHeightFt - 1.3, pt.yFt);
        roomGroup.add(blade);
      }
    });
  }
}

function updateWalkthroughMovement() {
  if (!walkthroughMode || !camera) return;
  const speed = 0.28;
  const forward = new THREE.Vector3();
  camera.getWorldDirection(forward);
  forward.y = 0;
  forward.normalize();

  const right = new THREE.Vector3().crossVectors(forward, camera.up).normalize();

  if (pressedKeys.has("KeyW") || pressedKeys.has("ArrowUp")) {
    camera.position.addScaledVector(forward, speed);
    controls.target.addScaledVector(forward, speed);
  }
  if (pressedKeys.has("KeyS") || pressedKeys.has("ArrowDown")) {
    camera.position.addScaledVector(forward, -speed);
    controls.target.addScaledVector(forward, -speed);
  }
  if (pressedKeys.has("KeyD") || pressedKeys.has("ArrowRight")) {
    camera.position.addScaledVector(right, speed);
    controls.target.addScaledVector(right, speed);
  }
  if (pressedKeys.has("KeyA") || pressedKeys.has("ArrowLeft")) {
    camera.position.addScaledVector(right, -speed);
    controls.target.addScaledVector(right, -speed);
  }
}

orbitModeBtn.addEventListener("click", () => {
  walkthroughMode = false;
  orbitModeBtn.className = "btn btn-dark btn-sm";
  walkModeBtn.className = "btn btn-outline btn-sm";
  if (camera && controls) {
    camera.position.set(state.dimensions.widthFt * 0.5, 34, state.dimensions.lengthFt * 1.45);
    controls.target.set(state.dimensions.widthFt * 0.5, 1, state.dimensions.lengthFt * 0.48);
  }
  walkHint.textContent = "Drag to rotate • Scroll to zoom • Right-drag to pan.";
});

walkModeBtn.addEventListener("click", () => {
  walkthroughMode = true;
  walkModeBtn.className = "btn btn-dark btn-sm";
  orbitModeBtn.className = "btn btn-outline btn-sm";
  if (camera && controls) {
    camera.position.set(state.dimensions.widthFt * 0.36, 5.4, state.dimensions.lengthFt * 0.85);
    controls.target.set(state.dimensions.widthFt * 0.55, 4.2, state.dimensions.lengthFt * 0.25);
  }
  walkHint.textContent = "Use W/A/S/D or Arrows to walk through + drag to look.";
});

// ---------------- VIEW SWITCHER ----------------
tab2D.addEventListener("click", () => {
  tab2D.classList.add("active");
  tab3D.classList.remove("active");
  view2D.classList.remove("hidden");
  view3D.classList.add("hidden");
  render2D();
});

tab3D.addEventListener("click", () => {
  tab3D.classList.add("active");
  tab2D.classList.remove("active");
  view2D.classList.add("hidden");
  view3D.classList.remove("hidden");
  if (!renderer) {
    init3D();
  } else {
    rebuild3DScene();
  }
});

// Init
syncUI();
render2D();