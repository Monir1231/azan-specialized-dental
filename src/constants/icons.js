import {
  Activity, AlignCenterHorizontal, Anchor, Award, Baby, Bone, Brush, Building2, Cpu, Crown, Droplets,
  Gem, HeartHandshake, HeartPulse, Layers, MessageCircle, Moon, ScanFace, ScanLine, ScanSearch,
  Shield, ShieldCheck, Siren, Smile, Sparkles, Stethoscope, Sun, Wand2, Zap,
} from 'lucide-react';

// Icon names come from src/data/data.json so services stay data-driven.
// Service cards are icon-based (no photos): one distinct icon per service.
export const SERVICE_ICONS = {
  activity: Activity, 'align-center-horizontal': AlignCenterHorizontal, anchor: Anchor,
  award: Award, baby: Baby, bone: Bone, brush: Brush, building: Building2, crown: Crown,
  droplets: Droplets, gem: Gem, layers: Layers, message: MessageCircle, moon: Moon,
  'scan-face': ScanFace, 'scan-line': ScanLine, 'scan-search': ScanSearch,
  shield: Shield, 'shield-check': ShieldCheck, siren: Siren, smile: Smile,
  sparkles: Sparkles, stethoscope: Stethoscope, 'heart-handshake': HeartHandshake,
  'heart-pulse': HeartPulse, cpu: Cpu, sun: Sun, wand: Wand2, zap: Zap, screw: Anchor,
};
