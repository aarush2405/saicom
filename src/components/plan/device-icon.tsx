import {
  BellRing, Cctv, CircleDot, Fence, HardDrive, KeyRound, Lightbulb, Monitor, Network, Phone,
  PhoneCall, Radio, RotateCw, ScanFace, Server, Wifi, type LucideIcon,
} from "lucide-react";
import type { DeviceKind } from "@/content/plan";

export const DEVICE_ICON: Record<DeviceKind, LucideIcon> = {
  camera: Cctv,
  recorder: HardDrive,
  detector: CircleDot,
  panel: BellRing,
  reader: KeyRound,
  controller: Server,
  barrier: Fence,
  rfid: Radio,
  turnstile: RotateCw,
  switch: Network,
  wifi: Wifi,
  display: Monitor,
  lighting: Lightbulb,
  face: ScanFace,
  computer: Monitor,
  epabx: PhoneCall,
  phone: Phone,
};
