import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import Hls from 'hls.js';
import QRCode from 'qrcode';
import {
  Tv, Search, Settings, Heart, Play, Pause, Plus, Upload, Globe2, Radio,
  Film, Trophy, Newspaper, X, ChevronLeft, ChevronRight, Volume2, VolumeX,
  Maximize, Minimize, RefreshCw, ListVideo, MonitorPlay, Trash2,
  Download, Sparkles, Music, Wifi, Clock, Star, Flame, Smartphone, QrCode,
  Copy, Check, Cast, Compass, RadioTower, Grid, LogIn, Bell, SlidersHorizontal,
  ExternalLink, Home, Monitor, User, LogOut, Lock, Mail, ShieldCheck, UserPlus
} from 'lucide-react';
import type { Channel, XtreamConfig } from './types';
import defaultChannelsData from './defaultChannels.json';

const DEFAULT_CHANNELS: Channel[] = defaultChannelsData as Channel[];

// TOFUN Professional Red-Maroon Combination Mark Logo (Icon Mark Left + TOFUN Wordmark Right, No Underline)
function TofunBrandLogo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const uid = React.useId().replace(/:/g, '');
  return (
    <div className={`tofun-combo-logo size-${size}`} aria-label="TOFUN">
      <svg
        className="tofun-combo-mark"
        viewBox="0 0 512 512"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`tofunBg-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f87171" />
            <stop offset="32%" stopColor="#dc2626" />
            <stop offset="68%" stopColor="#991b1b" />
            <stop offset="100%" stopColor="#450a0a" />
          </linearGradient>
          <linearGradient id={`tofunInner-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22060b" />
            <stop offset="55%" stopColor="#140407" />
            <stop offset="100%" stopColor="#2d0910" />
          </linearGradient>
          <radialGradient id={`tofunAura-${uid}`} cx="62%" cy="58%" r="55%">
            <stop offset="0%" stopColor="#dc2626" stopOpacity="0.34" />
            <stop offset="60%" stopColor="#7f1d1d" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#140407" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`tofunT-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="70%" stopColor="#fee2e2" />
            <stop offset="100%" stopColor="#fca5a5" />
          </linearGradient>
          <linearGradient id={`tofunPlay-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f87171" />
            <stop offset="45%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </linearGradient>
        </defs>
        <rect x="20" y="20" width="472" height="472" rx="116" fill={`url(#tofunBg-${uid})`} />
        <rect x="40" y="40" width="432" height="432" rx="98" fill={`url(#tofunInner-${uid})`} />
        <rect x="40" y="40" width="432" height="432" rx="98" fill={`url(#tofunAura-${uid})`} />
        <path d="M 110 56 H 402 C 430 56 452 78 452 106 V 130 C 340 164 180 154 60 120 V 106 C 60 78 82 56 110 56 Z" fill="#ffffff" fillOpacity="0.08" />
        <path d="M 332 134 A 50 50 0 0 1 382 184" fill="none" stroke="#f87171" strokeWidth="18" strokeLinecap="round" />
        <path d="M 332 96 A 88 88 0 0 1 420 184" fill="none" stroke="#b91c1c" strokeWidth="16" strokeLinecap="round" />
        <rect x="114" y="138" width="212" height="52" rx="16" fill={`url(#tofunT-${uid})`} />
        <rect x="194" y="168" width="54" height="208" rx="16" fill={`url(#tofunT-${uid})`} />
        <path d="M 278 226 L 390 294 C 401 301 401 316 390 323 L 278 390 C 267 397 254 389 254 376 L 254 240 C 254 227 267 219 278 226 Z" fill={`url(#tofunPlay-${uid})`} />
      </svg>
      <span className="tofun-combo-wordmark">TOFUN</span>
    </div>
  );
}

// Authentic Google Play Store SVG Icon
function PlayStoreIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" fill="none" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}>
      <path d="M48.7 13.1C44.3 17.6 41.7 24.3 41.7 33.1v445.8c0 8.8 2.6 15.5 7 20l242-242.9L48.7 13.1z" fill="#00D2FF" />
      <path d="M372.4 329.8l-81.7-81.8L48.7 498.9c5.3 2.9 12.1 3.3 19.8-1.2l303.9-167.9z" fill="#FF3A44" />
      <path d="M372.4 182.2L68.5 14.3C60.8 9.8 54 10.2 48.7 13.1l242 250.7 81.7-81.6z" fill="#00E676" />
      <path d="M464.3 234.8l-91.9-52.6-81.7 81.7 81.7 81.7 92.1-52.7c15.8-9 24.5-22.1 24.5-39 0-16.9-8.7-30.1-24.7-39.1z" fill="#FFC800" />
    </svg>
  );
}

// Authentic Google 'G' 4-color SVG Icon
function GoogleGIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
    </svg>
  );
}

// Featured OTT & Android TV Apps
export interface TVApp {
  id: string;
  name: string;
  subtitle?: string;
  logo: string;
  bgColor?: string;
  textColor?: string;
  url?: string;
  webUrl?: string;
  type?: 'channel' | 'ott' | 'tool';
  developer?: string;
  category?: 'ott' | 'live' | 'music' | 'tools';
  categoryLabel?: string;
  rating?: number;
  downloads?: string;
  size?: string;
  description?: string;
  row?: 'apps' | 'widgets';
}

export interface StoreCatalogApp extends TVApp {
  developer: string;
  category: 'ott' | 'live' | 'music' | 'tools';
  categoryLabel: string;
  rating: number;
  downloads: string;
  size: string;
  description: string;
  row: 'apps' | 'widgets';
}

const PLAY_STORE_APP: TVApp = {
  id: 'app-playstore',
  name: 'Google Play Store',
  subtitle: 'Official App Store',
  logo: '',
  bgColor: '#ffffff',
  textColor: '#01875f',
  url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
  webUrl: 'https://play.google.com/store/apps',
  type: 'ott'
};

const ALL_STORE_APPS: StoreCatalogApp[] = [
  {
    id: 'app-chorki',
    name: 'Chorki',
    subtitle: 'Film, Fun, Foorti',
    developer: 'Chorki Official',
    category: 'ott',
    categoryLabel: 'ওটিটি ও সিনেমা',
    rating: 4.8,
    downloads: '10M+',
    size: '22 MB',
    logo: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=200&auto=format&fit=crop&q=60',
    bgColor: '#ffffff',
    textColor: '#e81c5a',
    url: 'https://vods2.aynaott.com/gseriesDrama/tracks-v1a1/mono.ts.m3u8',
    webUrl: 'https://www.chorki.com',
    description: 'জনপ্রিয় বাংলা সিনেমা, ওয়েব সিরিজ ও অরিজিনাল নাটক দেখার সেরা প্ল্যাটফর্ম।',
    row: 'widgets'
  },
  {
    id: 'app-toffee',
    name: 'Toffee',
    subtitle: 'Live Sports & Dramas',
    developer: 'Banglalink Digital',
    category: 'ott',
    categoryLabel: 'ওটিটি ও সিনেমা',
    rating: 4.7,
    downloads: '50M+',
    size: '28 MB',
    logo: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?w=200&auto=format&fit=crop&q=60',
    bgColor: '#1d132b',
    textColor: '#f43f5e',
    url: 'https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8',
    webUrl: 'https://toffeelive.com',
    description: 'সরাসরি লাইভ ক্রিকেট, ফুটবল এবং শত শত টিভি চ্যানেল ও নাটক ফ্রিতে উপভোগ করুন।',
    row: 'widgets'
  },
  {
    id: 'app-netflix',
    name: 'Netflix',
    subtitle: 'Movies & TV Series',
    developer: 'Netflix, Inc.',
    category: 'ott',
    categoryLabel: 'ওটিটি ও সিনেমা',
    rating: 4.9,
    downloads: '1B+',
    size: '36 MB',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
    bgColor: '#ffffff',
    textColor: '#e50914',
    url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    webUrl: 'https://www.netflix.com',
    description: 'বিশ্ববিখ্যাত ব্লকবাস্টার সিনেমা, সিরিজ ও ডকুমেন্টারির বিশ্বসেরা ওটিটি।',
    row: 'apps'
  },
  {
    id: 'app-youtube',
    name: 'YouTube',
    subtitle: 'Live Videos & Music',
    developer: 'Google LLC',
    category: 'ott',
    categoryLabel: 'ভিডিও ও মিউজিক',
    rating: 4.9,
    downloads: '5B+',
    size: '42 MB',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg',
    bgColor: '#ffffff',
    textColor: '#ff0000',
    url: 'https://tv-trtworld.medya.trt.com.tr/master.m3u8',
    webUrl: 'https://www.youtube.com',
    description: 'অফিসিয়াল ইউটিউব টিভি অ্যাপ - হাই ডেফিনিশন ভিডিও, লাইভ নিউজ ও গান।',
    row: 'apps'
  },
  {
    id: 'app-prime',
    name: 'Prime Video',
    subtitle: 'Amazon Originals & Movies',
    developer: 'Amazon Mobile LLC',
    category: 'ott',
    categoryLabel: 'ওটিটি ও সিনেমা',
    rating: 4.6,
    downloads: '500M+',
    size: '34 MB',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/1/11/Amazon_Prime_Video_logo.svg',
    bgColor: '#00050d',
    textColor: '#00a8e1',
    url: 'https://amg00877-b4unew-amg00877c2-xiaomi-in-5489.playouts.now.amagi.tv/playlist.m3u8',
    webUrl: 'https://www.primevideo.com',
    description: 'অ্যামাজন অরিজিনালস, হিন্দি ও হলিউড সিনেমার প্রিমিয়াম কালেকশন।',
    row: 'apps'
  },
  {
    id: 'app-disney',
    name: 'Disney+ Hotstar',
    subtitle: 'Blockbuster Cinema & Cricket',
    developer: 'Novi Digital',
    category: 'ott',
    categoryLabel: 'ওটিটি ও সিনেমা',
    rating: 4.7,
    downloads: '500M+',
    size: '30 MB',
    logo: '',
    bgColor: '#040d29',
    textColor: '#1055ea',
    url: 'https://samitaorigin.tangotv.in/ALLTIMEMOVIES/SAMITAORIGIN/index.m3u8',
    webUrl: 'https://www.hotstar.com',
    description: 'ডিজনি প্লাস, মার্ভেল, স্টার প্লাস সিরিয়াল এবং সরাসরি লাইভ ক্রিকেট।',
    row: 'apps'
  },
  {
    id: 'app-hoichoi',
    name: 'Hoichoi',
    subtitle: 'Best of Bangla Movies',
    developer: 'Hoichoi Technologies',
    category: 'ott',
    categoryLabel: 'ওটিটি ও সিনেমা',
    rating: 4.6,
    downloads: '10M+',
    size: '25 MB',
    logo: '',
    bgColor: '#e31b23',
    textColor: '#ffffff',
    url: 'https://box.bbaria.net:8083/Jalsha_Movie/tracks-v1a1/mono.m3u8',
    webUrl: 'https://www.hoichoi.tv',
    description: 'সর্ববৃহৎ বাংলা বিনোদন প্ল্যাটফর্ম - ১০০+ এক্সক্লুসিভ সিরিজ ও সিনেমা।',
    row: 'widgets'
  },
  {
    id: 'app-zee5',
    name: 'Zee5',
    subtitle: 'Colors Bangla & Serials',
    developer: 'Zee Entertainment',
    category: 'ott',
    categoryLabel: 'ওটিটি ও সিনেমা',
    rating: 4.5,
    downloads: '100M+',
    size: '31 MB',
    logo: '',
    bgColor: '#170c2d',
    textColor: '#f58220',
    url: 'https://tvsen6.aynaott.com/ZeeBangla/index.m3u8',
    webUrl: 'https://www.zee5.com',
    description: 'জি বাংলা, জি সিনেমা ও জনপ্রিয় বাংলা সিরিয়াল লাইভ ও অন-ডিমান্ড।',
    row: 'widgets'
  },
  {
    id: 'app-bongo',
    name: 'Bongo BD',
    subtitle: 'All Entertainment',
    developer: 'Stellar Digital Ltd',
    category: 'ott',
    categoryLabel: 'ওটিটি ও সিনেমা',
    rating: 4.4,
    downloads: '10M+',
    size: '18 MB',
    logo: '',
    bgColor: '#d4145a',
    textColor: '#ffffff',
    url: 'http://alvetv.com/moviebanglatv/8080/index.m3u8',
    webUrl: 'https://bongobd.com',
    description: 'বাংলা নাটক, তামিল ডাব্বড মুভি এবং আকর্ষণীয় ওয়েব সিরিজ।',
    row: 'widgets'
  },
  {
    id: 'app-sonyliv',
    name: 'Sony LIV',
    subtitle: 'Live Sports & Premium TV',
    developer: 'Culver Max Entertainment',
    category: 'ott',
    categoryLabel: 'লাইভ ও স্পোর্টস',
    rating: 4.5,
    downloads: '100M+',
    size: '29 MB',
    logo: '',
    bgColor: '#0c0f1d',
    textColor: '#00e5ff',
    url: 'https://starsportshindiii.pages.dev/index.m3u8',
    webUrl: 'https://www.sonyliv.com',
    description: 'সনি টিভি, উয়েফা চ্যাম্পিয়ন্স লিগ ফুটবল ও লাইভ স্পোর্টস।',
    row: 'apps'
  },
  {
    id: 'app-tsports',
    name: 'T Sports',
    subtitle: 'Live Sports & Cricket',
    developer: 'Bashundhara Group',
    category: 'live',
    categoryLabel: 'লাইভ টিভি ও স্পোর্টস',
    rating: 4.8,
    downloads: '10M+',
    size: '16 MB',
    logo: '',
    bgColor: '#b91c1c',
    textColor: '#ffffff',
    url: 'https://raw.githubusercontent.com/iptv-org/iptv/master/streams/bd.m3u8',
    webUrl: 'https://tsports.com',
    description: 'বাংলাদেশের প্রথম ও একমাত্র স্পোর্টস চ্যানেল - BPL ও আন্তর্জাতিক খেলা।',
    row: 'widgets'
  },
  {
    id: 'app-spotify',
    name: 'Spotify TV',
    subtitle: 'Bangla & Global Music',
    developer: 'Spotify AB',
    category: 'music',
    categoryLabel: 'মিউজিক ও গান',
    rating: 4.8,
    downloads: '1B+',
    size: '27 MB',
    logo: '',
    bgColor: '#121212',
    textColor: '#1db954',
    url: 'https://mumt05.tangotv.in/87NeALx2SANGEETBANGLA/index.m3u8',
    webUrl: 'https://open.spotify.com',
    description: 'কোটি কোটি গান, পডকাস্ট ও বাংলা অ্যালবাম ব্যাকগ্রাউন্ডে শুনুন।',
    row: 'apps'
  },
  {
    id: 'app-ytmusic',
    name: 'YouTube Music',
    subtitle: 'Official Music & Playlists',
    developer: 'Google LLC',
    category: 'music',
    categoryLabel: 'মিউজিক ও গান',
    rating: 4.7,
    downloads: '1B+',
    size: '26 MB',
    logo: '',
    bgColor: '#000000',
    textColor: '#ff0000',
    webUrl: 'https://music.youtube.com',
    description: 'ইউটিউব এর অফিসিয়াল মিউজিক স্ট্রিমিং অ্যাপ।',
    row: 'apps'
  },
  {
    id: 'app-jiocinema',
    name: 'JioCinema',
    subtitle: 'Movies, Cricket & HBO',
    developer: 'Viacom18 Media',
    category: 'ott',
    categoryLabel: 'ওটিটি ও সিনেমা',
    rating: 4.6,
    downloads: '500M+',
    size: '35 MB',
    logo: '',
    bgColor: '#1a0933',
    textColor: '#d946ef',
    webUrl: 'https://www.jiocinema.com',
    description: 'আইপিএল লাইভ, ভারতীয় সিনেমা এবং এইচবিও অরিজিনালস।',
    row: 'widgets'
  },
  {
    id: 'app-bioscope',
    name: 'Bioscope',
    subtitle: 'GP Live TV & Series',
    developer: 'Grameenphone',
    category: 'ott',
    categoryLabel: 'ওটিটি ও সিনেমা',
    rating: 4.5,
    downloads: '10M+',
    size: '19 MB',
    logo: '',
    bgColor: '#005b94',
    textColor: '#ffffff',
    url: 'https://byphdgllyk.gpcdn.net/hls/deeptotv/index.m3u8',
    webUrl: 'https://www.bioscopelive.com',
    description: 'গ্রামীণফোনের অফিসিয়াল ওটিটি - লাইভ টিভি ও এক্সক্লুসিভ নাটক।',
    row: 'widgets'
  },
  {
    id: 'app-iscreen',
    name: 'iScreen',
    subtitle: 'Channel I OTT Hub',
    developer: 'Impress Telefilm Ltd',
    category: 'ott',
    categoryLabel: 'ওটিটি ও সিনেমা',
    rating: 4.3,
    downloads: '5M+',
    size: '15 MB',
    logo: '',
    bgColor: '#0f381e',
    textColor: '#22c55e',
    url: 'https://tvsen6.aynaott.com/FNHpYvGZ7FkCE10PwTHm/index.m3u8',
    webUrl: 'https://iscreen.com.bd',
    description: 'চ্যানেল আই এর সমস্ত অনুষ্ঠান, নাটক ও সিনেমা।',
    row: 'widgets'
  },
  {
    id: 'app-vlc',
    name: 'VLC for Android',
    subtitle: 'Powerful 4K/HDR Player',
    developer: 'VideoLAN',
    category: 'tools',
    categoryLabel: 'টুলস ও প্লেয়ার',
    rating: 4.9,
    downloads: '100M+',
    size: '38 MB',
    logo: '',
    bgColor: '#ff8800',
    textColor: '#ffffff',
    webUrl: 'https://www.videolan.org/vlc/',
    description: 'সব ধরণের ভিডিও ও অডিও ফরম্যাট এবং নেটওয়ার্ক স্ট্রিম চালানোর সেরা প্লেয়ার।',
    row: 'apps'
  },
  {
    id: 'app-mxplayer',
    name: 'MX Player TV',
    subtitle: 'Web Series & HD Video',
    developer: 'MX Media',
    category: 'tools',
    categoryLabel: 'টুলস ও প্লেয়ার',
    rating: 4.6,
    downloads: '500M+',
    size: '32 MB',
    logo: '',
    bgColor: '#0284c7',
    textColor: '#ffffff',
    webUrl: 'https://www.mxplayer.in',
    description: 'অনলাইন ওয়েব সিরিজ, সিনেমা এবং হাই কোয়ালিটি টিভি প্লেয়ার।',
    row: 'apps'
  },
  {
    id: 'app-kodi',
    name: 'KODI Media Center',
    subtitle: 'Home Theater Media Hub',
    developer: 'XBMC Foundation',
    category: 'tools',
    categoryLabel: 'টুলস ও প্লেয়ার',
    rating: 4.7,
    downloads: '50M+',
    size: '65 MB',
    logo: '',
    bgColor: '#1793d1',
    textColor: '#ffffff',
    webUrl: 'https://kodi.tv',
    description: 'সম্পূর্ণ ওপেন-সোর্স হোম থিয়েটার সফটওয়্যার।',
    row: 'widgets'
  },
  {
    id: 'app-tvweb',
    name: 'TVWeb Browser',
    subtitle: 'High Speed TV Browser',
    developer: 'TVWeb Team',
    category: 'tools',
    categoryLabel: 'টুলস ও প্লেয়ার',
    rating: 4.5,
    downloads: '10M+',
    size: '12 MB',
    logo: '',
    bgColor: '#ffffff',
    textColor: '#0284c7',
    url: 'https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8',
    webUrl: 'https://www.google.com',
    description: 'টিভির জন্য স্পেশালি অপ্টিমাইজড ব্রাউজার।',
    row: 'widgets'
  },
  {
    id: 'app-crunchyroll',
    name: 'Crunchyroll',
    subtitle: 'Anime & Manga Series',
    developer: 'Crunchyroll, LLC',
    category: 'ott',
    categoryLabel: 'ওটিটি ও সিনেমা',
    rating: 4.7,
    downloads: '100M+',
    size: '33 MB',
    logo: '',
    bgColor: '#23252b',
    textColor: '#f47521',
    url: 'https://test-streams.mux.dev/test_001/stream.m3u8',
    webUrl: 'https://www.crunchyroll.com',
    description: 'বিশ্বের বৃহত্তম এনিমে লাইব্রেরি - ডাব্বড ও সাবটাইটেলসহ।',
    row: 'apps'
  },
  {
    id: 'app-appletv',
    name: 'Apple TV+',
    subtitle: 'Apple Originals & Cinema',
    developer: 'Apple Inc.',
    category: 'ott',
    categoryLabel: 'ওটিটি ও সিনেমা',
    rating: 4.6,
    downloads: '50M+',
    size: '28 MB',
    logo: '',
    bgColor: '#000000',
    textColor: '#ffffff',
    url: 'https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8',
    webUrl: 'https://tv.apple.com',
    description: 'পুরস্কারপ্রাপ্ত অ্যাপল অরিজিনাল সিরিজ ও চলচ্চিত্র।',
    row: 'apps'
  },
  {
    id: 'app-fastcast',
    name: 'FastCast',
    subtitle: 'Mobile Cast & Remote',
    developer: 'TOFUN',
    category: 'tools',
    categoryLabel: 'টুলস ও প্লেয়ার',
    rating: 5.0,
    downloads: '1M+',
    size: '8 MB',
    logo: '',
    bgColor: '#00a8e8',
    textColor: '#ffffff',
    type: 'tool',
    webUrl: '',
    description: 'স্মার্টফোনকে রিমোট ও এয়ার মাউস হিসেবে কানেক্ট করার টুল।',
    row: 'apps'
  },
  {
    id: 'app-player',
    name: 'TOFUN Player',
    subtitle: '4K Ultra HD Player',
    developer: 'TOFUN',
    category: 'tools',
    categoryLabel: 'টুলস ও প্লেয়ার',
    rating: 5.0,
    downloads: '1M+',
    size: '10 MB',
    logo: '',
    bgColor: '#0072ce',
    textColor: '#ffffff',
    url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    type: 'ott',
    webUrl: '',
    description: 'বিল্ট-ইন ৪কে আল্ট্রা এইচডি প্লেয়ার এবং অডিও ইকুইলাইজার।',
    row: 'apps'
  }
];

function classifyCategory(c: Channel): string {
  const s = (c.group + ' ' + c.name).toLowerCase();
  if (c.group === 'Indian TV' || /colors|jalsha|zee 24|aakaash|sangeet bangla|ruposhi|goldmines|b4u|9x|star sports|dd sports|&tv|asianet|cineplex|bolly|dd bangla|amar bangla/i.test(s)) {
    return 'india';
  }
  if (/bangla|bd|bangladesh|dhaka|chittagong|somoy|jamuna|ekattor|dbc|independent|ntv|rtv|deepto|gtv|btv|maasranga|nagorik|atn|channel s|bijoy|ananda|desh|duronto|global tv|asian tv|mohana|my tv|nexus|channel 9|green tv|sa tv/.test(s)) return 'bd';
  if (/sport|cricket|football|tennis|espn|fifa|racing|red bull|combat|fight/.test(s)) return 'sports';
  if (/movie|cinema|film|hbo|cinemax|blockbuster|animation|bunny|mux/.test(s)) return 'movies';
  if (/news|bbc|cnn|al.?jazeera|sky news|reuters|euronews|cna|wion|trt|nhk|france 24|dw|24/.test(s)) return 'news';
  if (/music|song|mtv|vh1|radio|clubbing|trace/.test(s)) return 'music';
  return 'general';
}

// ⚡ INSTANT-START CDN PRE-WARMING ENGINE (Eliminates DNS/TLS/Manifest Loading Delay)
const prewarmedUrls = new Map<string, number>();
const preconnectedOrigins = new Set<string>();

function preconnectOrigin(url: string) {
  if (typeof document === 'undefined' || !url) return;
  try {
    const origin = new URL(url).origin;
    if (preconnectedOrigins.has(origin)) return;
    preconnectedOrigins.add(origin);
    const link1 = document.createElement('link');
    link1.rel = 'preconnect';
    link1.href = origin;
    link1.crossOrigin = 'anonymous';
    document.head.appendChild(link1);
    const link2 = document.createElement('link');
    link2.rel = 'dns-prefetch';
    link2.href = origin;
    document.head.appendChild(link2);
  } catch {}
}

function prewarmStreamUrl(url?: string) {
  if (!url || typeof fetch === 'undefined') return;
  const trimmed = url.trim();
  if (!trimmed.startsWith('http')) return;
  const now = Date.now();
  const last = prewarmedUrls.get(trimmed) || 0;
  if (now - last < 25000) return; // Already warm in last 25s
  prewarmedUrls.set(trimmed, now);
  preconnectOrigin(trimmed);
  try {
    fetch(trimmed, { method: 'GET', mode: 'no-cors', credentials: 'omit' }).catch(() => {});
  } catch {}
}

// 🚀 INSTANT-START ZERO-LOADING HLS STREAM ENGINE (200ms First-Frame + Zero Buffering)
const getUltraHlsConfig = () => ({
  enableWorker: true,
  lowLatencyMode: false,            // Standard smooth HLS buffer prevents live-edge rebuffering stalls
  startFragPrefetch: true,          // Prefetch first video chunk in parallel with playlist for instant start
  backBufferLength: 60,             // Clean backbuffer prevents memory lag on mobile/TV
  maxBufferLength: 30,              // Smooth 30s ahead cushion
  maxMaxBufferLength: 90,           // Forward buffer cap 90s
  maxBufferSize: 100 * 1024 * 1024, // 100MB high-throughput buffer memory per stream
  maxBufferHole: 1.0,               // Auto-jump over micro-gaps up to 1.0s without freezing
  highBufferWatchdogPeriod: 1,      // Watchdog checks buffer health every second
  nudgeOffset: 0.2,                 // Smooth micro-nudge past frame drops
  nudgeMaxRetry: 12,                // 12 auto-retries before stalling
  maxFragLookUpTolerance: 0.25,
  liveSyncDurationCount: 2,         // Start playing immediately with just 2 segments (instant open!)
  liveMaxLatencyDurationCount: 10,  // Generous latency window prevents forced re-seeks
  liveDurationInfinity: true,

  // CDN Congestion Defense & Fast Retries
  manifestLoadingTimeOut: 12000,
  manifestLoadingMaxRetry: 8,
  manifestLoadingRetryDelay: 300,
  manifestLoadingMaxRetryTimeout: 6000,

  levelLoadingTimeOut: 12000,
  levelLoadingMaxRetry: 8,
  levelLoadingRetryDelay: 300,
  levelLoadingMaxRetryTimeout: 6000,

  fragLoadingTimeOut: 18000,
  fragLoadingMaxRetry: 10,
  fragLoadingRetryDelay: 300,
  fragLoadingMaxRetryTimeout: 8000,

  // Instant-Start Adaptive Bitrate (ABR) - Zero loading wait, ramps up to HD smoothly
  abrEwmaDefaultEstimate: 400000,   // Start fast immediately without stalling
  abrEwmaFastLive: 3.0,
  abrEwmaSlowLive: 9.0,
  abrBandWidthFactor: 0.85,
  abrBandWidthUpFactor: 0.7,
  abrMaxWithRealBitrate: true,
  capLevelToPlayerSize: true,
  startLevel: 0,                    // Load fastest variant first for instant first-frame, then auto-HD!
  testBandwidth: false,             // Skip startup bandwidth probe delay
  progressive: true,
  xhrSetup: (xhr: XMLHttpRequest) => {
    xhr.withCredentials = false;
    try {
      xhr.timeout = 18000;
    } catch {}
  }
});

const CHANNELS_VERSION = 'sazib-tv-v6';
const SAZIB_LIVE_ORIGIN = 'https://tofun-tv.vercel.app';
const ADMIN_CONTROL_URL = 'https://tofun-admin.vercel.app/site-control.json';
const ADMIN_CHANNELS_URL = 'https://tofun-admin.vercel.app/channels.json';

const isAndroidNativeApp =
  typeof window !== 'undefined' &&
  (Boolean((window as any).Capacitor?.isNativePlatform?.()) ||
    /capacitor:/i.test(window.location.protocol) ||
    (window.location.protocol === 'https:' && window.location.hostname === 'localhost' && /Android/i.test(navigator.userAgent)));

const isElectronDesktopApp =
  typeof window !== 'undefined' &&
  (Boolean((window as any).sazibApi) || window.location.protocol === 'file:' || /Electron/i.test(navigator.userAgent));

const APP_PLATFORM: 'android' | 'pc' | 'web' = isElectronDesktopApp
  ? 'pc'
  : isAndroidNativeApp
    ? 'android'
    : 'web';

const SAZIB_API_BASE =
  typeof window !== 'undefined' &&
  window.location.protocol === 'https:' &&
  window.location.hostname !== 'localhost' &&
  window.location.hostname !== '127.0.0.1'
    ? ''
    : SAZIB_LIVE_ORIGIN;

export type AppLanguage = 'bn' | 'en' | 'hi' | 'ar' | 'ur';

const APP_LANGUAGES: { code: AppLanguage; flag: string; names: Record<AppLanguage, string> }[] = [
  { code: 'bn', flag: '🇧🇩', names: { bn: 'বাংলা', en: 'Bengali', hi: 'बंगाली', ar: 'البنغالية', ur: 'بنگالی' } },
  { code: 'en', flag: '🇬🇧', names: { bn: 'ইংরেজি', en: 'English', hi: 'अंग्रेजी', ar: 'الإنجليزية', ur: 'انگریزی' } },
  { code: 'hi', flag: '🇮🇳', names: { bn: 'হিন্দি', en: 'Hindi', hi: 'हिन्दी', ar: 'الهندية', ur: 'ہندی' } },
  { code: 'ar', flag: '🇸🇦', names: { bn: 'আরবি', en: 'Arabic', hi: 'अरबी', ar: 'العربية', ur: 'عربی' } },
  { code: 'ur', flag: '🇵🇰', names: { bn: 'উর্দু', en: 'Urdu', hi: 'उर्दू', ar: 'الأردية', ur: 'اردو' } },
];

const APP_COUNTRIES: { code: string; flag: string; names: Record<AppLanguage, string> }[] = [
  { code: 'BD', flag: '🇧🇩', names: { bn: 'বাংলাদেশ', en: 'Bangladesh', hi: 'बांग्लादेश', ar: 'بنغلاديش', ur: 'بنگلہ دیش' } },
  { code: 'IN', flag: '🇮🇳', names: { bn: 'ভারত', en: 'India', hi: 'भारत', ar: 'الهند', ur: 'بھارت' } },
  { code: 'PK', flag: '🇵🇰', names: { bn: 'পাকিস্তান', en: 'Pakistan', hi: 'पाकिस्तान', ar: 'باكستان', ur: 'پاکستان' } },
  { code: 'SA', flag: '🇸🇦', names: { bn: 'সৌদি আরব', en: 'Saudi Arabia', hi: 'सऊदी अरब', ar: 'المملكة العربية السعودية', ur: 'سعودی عرب' } },
  { code: 'AE', flag: '🇦🇪', names: { bn: 'সংযুক্ত আরব আমিরাত', en: 'UAE', hi: 'संयुक्त अरब अमीरात', ar: 'الإمارات', ur: 'متحدہ عرب امارات' } },
  { code: 'QA', flag: '🇶🇦', names: { bn: 'কাতার', en: 'Qatar', hi: 'क़तर', ar: 'قطر', ur: 'قطر' } },
  { code: 'KW', flag: '🇰🇼', names: { bn: 'কুয়েত', en: 'Kuwait', hi: 'कुवैत', ar: 'الكويت', ur: 'کویت' } },
  { code: 'MY', flag: '🇲🇾', names: { bn: 'মালয়েশিয়া', en: 'Malaysia', hi: 'मलेशिया', ar: 'ماليزيا', ur: 'ملائیشیا' } },
  { code: 'SG', flag: '🇸🇬', names: { bn: 'সিঙ্গাপুর', en: 'Singapore', hi: 'सिंगापुर', ar: 'سنغافورة', ur: 'سنگاپور' } },
  { code: 'GB', flag: '🇬🇧', names: { bn: 'যুক্তরাজ্য', en: 'United Kingdom', hi: 'यूनाइटेड किंगडम', ar: 'المملكة المتحدة', ur: 'برطانیہ' } },
  { code: 'US', flag: '🇺🇸', names: { bn: 'যুক্তরাষ্ট্র', en: 'United States', hi: 'संयुक्त राज्य अमेरिका', ar: 'الولايات المتحدة', ur: 'امریکہ' } },
  { code: 'CA', flag: '🇨🇦', names: { bn: 'কানাডা', en: 'Canada', hi: 'कनाडा', ar: 'كندا', ur: 'کینیڈا' } },
  { code: 'AU', flag: '🇦🇺', names: { bn: 'অস্ট্রেলিয়া', en: 'Australia', hi: 'ऑस्ट्रेलिया', ar: 'أستراليا', ur: 'آسٹریلیا' } },
  { code: 'GLOBAL', flag: '🌍', names: { bn: 'গ্লোবাল / আন্তর্জাতিক', en: 'Global / International', hi: 'ग्लोबल / अंतर्राष्ट्रीय', ar: 'عالمي / دولي', ur: 'عالمی / انٹرنیشنل' } },
];

const UI_TEXT: Record<AppLanguage, {
  searchPlaceholder: string;
  searchResultsFor: string;
  clickToWatch: string;
  noChannelsFound: string;
  login: string;
  back: string;
  home: string;
  tv: string;
  ott: string;
  remote: string;
  settings: string;
  settingsTitle: string;
  settingsBadge: string;
  langCountryTitle: string;
  selectCountry: string;
  selectLanguage: string;
  countryChangedTitle: string;
  seeAll: string;
  itemsUnit: string;
  railPlayStore: string;
  railApps: string;
  railWidgets: string;
  railBd: string;
  railIndia: string;
  railSports: string;
  railMovies: string;
  railNews: string;
  titleApps: string;
  titleWidgets: string;
  titleBd: string;
  titleIndia: string;
  titleSports: string;
  titleMovies: string;
  titleNews: string;
  deviceLayoutTitle: string;
  devAuto: string;
  autoDetectedLabel: string;
  devMobileName: string;
  devTabletName: string;
  devLaptopName: string;
  devPcName: string;
  devTvName: string;
  autoRotateTitle: string;
  autoRotateSub: string;
  onLabel: string;
  offLabel: string;
  buffering: string;
  channelGuide: string;
  filterChannels: string;
  streamUnavailable: string;
  streamOfflineDesc: string;
  nextChannelBtn: string;
  webApp: string;
  directLiveStream: string;
  separateWindow: string;
  openInChrome: string;
  opening: string;
  ytPlaceholder: string;
  playSearch: string;
  openFull: string;
  ottVerified: string;
  ottOpenUse: string;
  ottWatchLiveInApp: string;
  ottCustomLinkPh: string;
  playBtn: string;
  popularOtt: string;
  storeAll: string;
  storeOtt: string;
  storeLive: string;
  storeMusic: string;
  storeTools: string;
  storeInstalled: string;
  storeCustom: string;
  storeWeb: string;
  storeSearchPh: string;
  myAccount: string;
  accountLogin: string;
  createAccount: string;
  favChannels: string;
  totalChannels: string;
  logoutBtn: string;
  okBtn: string;
  memberAccessBadge: string;
  authSubtitle: string;
  tabLogin: string;
  tabSignup: string;
  labelEmailOrPhone: string;
  labelActivationCode: string;
  labelFullName: string;
  labelEmail: string;
  labelPhone: string;
  labelAddress: string;
  labelNid: string;
  btnLoginSubmit: string;
  btnVerifying: string;
  btnSignupSubmit: string;
  btnSendingCode: string;
  codeSentTitle: string;
  codeSentDesc: string;
  yourCodeLabel: string;
  btnCopyCode: string;
  btnLoginWithCode: string;
  supportLabel: string;
  accountBadgePill: string;
  addressLabel: string;
  expiryLabel: string;
  supportWhatsAppLabel: string;
  paymentNumberLabel: string;
  nagodBkashNote: string;
  copyBtn: string;
  copiedTitle: string;
  emailLabelShort: string;
  phoneSmsLabel: string;
  liveTvGridTitle: string;
  liveTvGridDesc: string;
  ottGridTitle: string;
  ottGridDesc: string;
  homeScreenTitle: string;
  accountLoginTooltip: string;
  authFillFields: string;
  authInvalidEmail: string;
  authInvalidPhone: string;
  authDuplicateAccount: string;
  authServerError: string;
  authSignupError: string;
  authEnterCredentials: string;
  authRemovedError: string;
  authNotFoundError: string;
  authBlockedError: string;
  authExpiredErrorPrefix: string;
  authLoginSuccess: string;
  authLoginVerified: string;
  authLoginError: string;
  authLogoutTitle: string;
  authLogoutDesc: string;
}> = {
  bn: {
    searchPlaceholder: 'চ্যানেল, খেলা বা মুভি খুঁজুন...',
    searchResultsFor: 'সার্চ ফলাফল:',
    clickToWatch: 'সরাসরি দেখতে যেকোনো চ্যানেলে ক্লিক করুন',
    noChannelsFound: 'কোনো চ্যানেল পাওয়া যায়নি। অন্য কিছু লিখে খুঁজুন।',
    login: 'লগইন',
    back: 'ফিরে যান',
    home: 'হোম',
    tv: 'টিভি',
    ott: 'ওটিটি',
    remote: 'রিমোট',
    settings: 'সেটিংস',
    settingsTitle: 'সেটিংস ও ভাষা সেটআপ',
    settingsBadge: 'TOFUN সেটিংস',
    langCountryTitle: 'ভাষা ও দেশ সেটআপ',
    selectCountry: 'দেশ নির্বাচন করুন',
    selectLanguage: 'ভাষা নির্বাচন করুন',
    countryChangedTitle: 'দেশ পরিবর্তিত হয়েছে',
    seeAll: 'সব দেখুন ›',
    itemsUnit: 'টি',
    railPlayStore: 'প্লে স্টোর',
    railApps: 'অ্যাপস',
    railWidgets: 'ওটিটি',
    railBd: 'Bangladesh TV',
    railIndia: 'ইন্ডিয়ান টিভি',
    railSports: 'স্পোর্টস',
    railMovies: 'মুভিজ',
    railNews: 'নিউজ ২৪/৭',
    titleApps: 'অ্যান্ড্রয়েড টিভি অ্যাপস',
    titleWidgets: 'স্মার্ট ওটিটি প্ল্যাটফর্ম',
    titleBd: 'বাংলাদেশি লাইভ টিভি',
    titleIndia: 'ইন্ডিয়ান লাইভ টিভি',
    titleSports: 'লাইভ স্পোর্টস ও ক্রিকেট',
    titleMovies: 'মুভিজ ও সিনেমা',
    titleNews: '২৪/৭ ব্রেকিং নিউজ',
    deviceLayoutTitle: 'ডিভাইস ও ডিসপ্লে লেআউট',
    devAuto: '⚡ অটো',
    autoDetectedLabel: 'অটো ডিটেক্টেড:',
    devMobileName: 'মোবাইল',
    devTabletName: 'ট্যাবলেট',
    devLaptopName: 'ল্যাপটপ',
    devPcName: 'পিসি',
    devTvName: 'টিভি',
    autoRotateTitle: '🔄 ফোন ও ট্যাবলেট অটো-রোটেট',
    autoRotateSub: 'ফোন বা ট্যাবলেট ঘোরালে ডিসপ্লে স্বয়ংক্রিয়ভাবে ঘুরবে',
    onLabel: 'চালু ✓',
    offLabel: 'বন্ধ',
    buffering: 'লোড হচ্ছে',
    channelGuide: 'কুইক চ্যানেল গাইড',
    filterChannels: 'চ্যানেল খুঁজুন...',
    streamUnavailable: 'স্ট্রিম বর্তমানে অফলাইন',
    streamOfflineDesc: 'এই চ্যানেলটি এখন অফলাইন আছে, অন্য চ্যানেলে সুইচ করুন।',
    nextChannelBtn: 'পরবর্তী চ্যানেল',
    webApp: 'ওয়েব অ্যাপ',
    directLiveStream: 'সরাসরি লাইভ স্ট্রিম',
    separateWindow: 'আলাদা উইন্ডো',
    openInChrome: 'ব্রাউজারে খুলুন',
    opening: 'ওপেন হচ্ছে...',
    ytPlaceholder: 'যেকোনো ইউটিউব লিংক দিন বা সার্চ করুন...',
    playSearch: 'প্লে / সার্চ',
    openFull: 'ফুল খুলুন',
    ottVerified: 'অফিসিয়াল ওটিটি প্ল্যাটফর্ম • ফুল এইচডি / ৪কে',
    ottOpenUse: 'ওপেন ও ব্যবহার করুন',
    ottWatchLiveInApp: 'অ্যাপের ভেতরেই লাইভ দেখুন',
    ottCustomLinkPh: 'অথবা যেকোনো স্ট্রিম বা ভিডিও লিংক পেস্ট করুন...',
    playBtn: 'প্লে করুন',
    popularOtt: 'জনপ্রিয় ওটিটি:',
    storeAll: '🌟 সকল অ্যাপস',
    storeOtt: '🎬 ওটিটি ও সিনেমা',
    storeLive: '📺 লাইভ টিভি ও স্পোর্টস',
    storeMusic: '🎵 মিউজিক',
    storeTools: '🛠️ টুলস ও প্লেয়ার',
    storeInstalled: '⬇️ ইনস্টলকৃত',
    storeCustom: '➕ কাস্টম অ্যাপ',
    storeWeb: '🌐 প্লে স্টোর ওয়েব',
    storeSearchPh: 'প্লে স্টোরে অ্যাপ খুঁজুন...',
    myAccount: 'আমার অ্যাকাউন্ট',
    accountLogin: 'অ্যাকাউন্ট লগইন',
    createAccount: 'নতুন অ্যাকাউন্ট তৈরি করুন',
    favChannels: 'প্রিয় চ্যানেল',
    totalChannels: 'মোট চ্যানেল',
    logoutBtn: 'সাইন আউট',
    okBtn: 'ঠিক আছে',
    memberAccessBadge: 'TOFUN • মেম্বার অ্যাক্সেস',
    authSubtitle: 'TOFUN ব্যবহার করতে আপনার অ্যাকাউন্টে লগইন অথবা নতুন অ্যাকাউন্ট তৈরি করুন।',
    tabLogin: 'লগইন',
    tabSignup: 'সাইন আপ',
    labelEmailOrPhone: 'ইমেইল বা ফোন নাম্বার',
    labelActivationCode: 'অ্যাক্টিভেশন কোড',
    labelFullName: 'পূর্ণ নাম *',
    labelEmail: 'ইমেইল অ্যাড্রেস *',
    labelPhone: 'ফোন নাম্বার *',
    labelAddress: 'ঠিকানা / অ্যাড্রেস *',
    labelNid: 'এনআইডি কার্ড নাম্বার *',
    btnLoginSubmit: '✓ অ্যাক্টিভেশন কোড দিয়ে লগইন করুন',
    btnVerifying: '⏳ ভেরিফাই করা হচ্ছে...',
    btnSignupSubmit: '📩 সাইন আপ করে অ্যাক্টিভেশন কোড নিন',
    btnSendingCode: '⏳ কোড পাঠানো হচ্ছে...',
    codeSentTitle: 'অ্যাক্টিভেশন কোড পাঠানো হয়েছে!',
    codeSentDesc: 'আপনার ইমেইল ও ফোন নাম্বারে অ্যাক্টিভেশন কোড পাঠানো হয়েছে:',
    yourCodeLabel: 'আপনার অ্যাক্টিভেশন কোড',
    btnCopyCode: 'কোড কপি করুন',
    btnLoginWithCode: 'কোড দিয়ে লগইন',
    supportLabel: 'সাপোর্ট:',
    accountBadgePill: 'TOFUN অ্যাকাউন্ট',
    addressLabel: 'অ্যাড্রেস:',
    expiryLabel: 'মেয়াদ:',
    supportWhatsAppLabel: '💬 সাপোর্ট হোয়াটসঅ্যাপ:',
    paymentNumberLabel: '💳 পেমেন্ট নাম্বার:',
    nagodBkashNote: '(নগদ/বিকাশ)',
    copyBtn: 'কপি',
    copiedTitle: '✓ কপি হয়েছে',
    emailLabelShort: '📧 ইমেইল:',
    phoneSmsLabel: '📱 ফোন এসএমএস:',
    liveTvGridTitle: '📺 সরাসরি লাইভ টিভি',
    liveTvGridDesc: 'সব চ্যানেল গ্রিড লেআউটে দেখানো হচ্ছে',
    ottGridTitle: '🎬 ওটিটি ও অ্যাপস',
    ottGridDesc: 'সব ওটিটি প্ল্যাটফর্ম গ্রিড লেআউটে দেখানো হচ্ছে',
    homeScreenTitle: '🏠 হোম স্ক্রিন',
    accountLoginTooltip: 'অ্যাকাউন্ট লগইন / সাইন আপ করুন',
    authFillFields: 'অনুগ্রহ করে নাম, ইমেইল, ফোন নাম্বার এবং অ্যাড্রেস পূরণ করুন।',
    authInvalidEmail: 'অনুগ্রহ করে একটি সঠিক ইমেইল অ্যাড্রেস দিন।',
    authInvalidPhone: 'অনুগ্রহ করে সঠিক ১১ ডিজিটের মোবাইল নাম্বার দিন।',
    authDuplicateAccount: 'এই ইমেইল বা ফোন নাম্বার দিয়ে ইতিমধ্যেই অ্যাকাউন্ট আছে। অ্যাক্টিভেশন কোড দিয়ে লগইন করুন।',
    authServerError: 'সার্ভার ও অ্যাডমিন প্যানেলের সাথে সংযোগ হয়নি। ইন্টারনেট চালু রেখে আবার চেষ্টা করুন।',
    authSignupError: 'অ্যাকাউন্ট তৈরি করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।',
    authEnterCredentials: 'অনুগ্রহ করে আপনার ইমেইল/ফোন নাম্বার এবং অ্যাক্টিভেশন কোড দিন।',
    authRemovedError: 'অ্যাডমিন প্যানেল থেকে আপনার অ্যাকাউন্ট রিমুভ করা হয়েছে। অ্যাক্সেস পেতে অ্যাডমিনের সাথে যোগাযোগ করুন (01614703406)।',
    authNotFoundError: 'কাস্টমার পোর্টালে আপনার তথ্য পাওয়া যায়নি বা অ্যাক্টিভেশন কোড সঠিক নয়। অ্যাক্সেস পেতে সাইন আপ করুন অথবা অ্যাডমিনের সাথে যোগাযোগ করুন।',
    authBlockedError: 'আপনার অ্যাকাউন্টটি অ্যাডমিন কর্তৃক ব্লক করা হয়েছে।',
    authExpiredErrorPrefix: 'আপনার সাবস্ক্রিপশনের মেয়াদ শেষ হয়ে গেছে:',
    authLoginSuccess: '✓ লগইন সফল',
    authLoginVerified: 'অ্যাক্টিভেশন কোড ভেরিফাইড',
    authLoginError: 'লগইন করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।',
    authLogoutTitle: 'লগআউট সম্পন্ন',
    authLogoutDesc: 'আপনি সফলভাবে সাইন আউট করেছেন',
  },
  en: {
    searchPlaceholder: 'Search channels, sports or movies...',
    searchResultsFor: 'Search Results for:',
    clickToWatch: 'Click any channel to watch immediately',
    noChannelsFound: 'No channels found. Try another keyword.',
    login: 'Login',
    back: 'Back',
    home: 'Home',
    tv: 'Live TV',
    ott: 'OTT',
    remote: 'Remote',
    settings: 'Settings',
    settingsTitle: 'Settings & Language Setup',
    settingsBadge: 'TOFUN SETTINGS',
    langCountryTitle: 'LANGUAGE & COUNTRY SETUP',
    selectCountry: 'Select Country',
    selectLanguage: 'Select Language',
    countryChangedTitle: 'Country Updated',
    seeAll: 'See All ›',
    itemsUnit: 'items',
    railPlayStore: 'Play Store',
    railApps: 'Apps',
    railWidgets: 'OTT',
    railBd: 'Bangladesh TV',
    railIndia: 'Indian TV',
    railSports: 'Sports',
    railMovies: 'Movies',
    railNews: 'News 24/7',
    titleApps: 'Android TV Apps',
    titleWidgets: 'Smart OTT Platforms',
    titleBd: 'Bangladeshi Live TV',
    titleIndia: 'Indian Live TV',
    titleSports: 'Live Sports & Cricket',
    titleMovies: 'Movies & Cinema',
    titleNews: '24/7 Breaking News',
    deviceLayoutTitle: 'DEVICE & DISPLAY LAYOUT',
    devAuto: '⚡ Auto',
    autoDetectedLabel: 'Auto Detected:',
    devMobileName: 'Mobile',
    devTabletName: 'Tablet',
    devLaptopName: 'Laptop',
    devPcName: 'PC',
    devTvName: 'TV',
    autoRotateTitle: '🔄 Phone & Tablet Auto-Rotate',
    autoRotateSub: 'Automatically rotate screen when turning your device',
    onLabel: 'ON ✓',
    offLabel: 'OFF',
    buffering: 'Buffering',
    channelGuide: 'Quick Channel Guide',
    filterChannels: 'Filter channels...',
    streamUnavailable: 'Stream Unavailable',
    streamOfflineDesc: 'This stream is currently offline or requires authorization.',
    nextChannelBtn: 'Switch to Next Channel',
    webApp: 'Web App',
    directLiveStream: 'Direct Live Stream',
    separateWindow: 'New Window',
    openInChrome: 'Open in Browser',
    opening: 'Opening...',
    ytPlaceholder: 'Paste any YouTube link or search...',
    playSearch: 'Play / Search',
    openFull: 'Open Full',
    ottVerified: 'Official OTT Platform • Full HD / 4K DRM',
    ottOpenUse: 'Open & Watch Now',
    ottWatchLiveInApp: 'Watch Live Inside App',
    ottCustomLinkPh: 'Or paste any stream or video link...',
    playBtn: 'Play Now',
    popularOtt: 'Popular OTT:',
    storeAll: '🌟 All Apps',
    storeOtt: '🎬 OTT & Movies',
    storeLive: '📺 Live TV & Sports',
    storeMusic: '🎵 Music',
    storeTools: '🛠️ Tools & Players',
    storeInstalled: '⬇️ Installed',
    storeCustom: '➕ Custom App',
    storeWeb: '🌐 Play Store Web',
    storeSearchPh: 'Search apps in Play Store...',
    myAccount: 'My Account',
    accountLogin: 'Account Login',
    createAccount: 'Create New Account',
    favChannels: 'Favorites',
    totalChannels: 'Total Channels',
    logoutBtn: 'Sign Out',
    okBtn: 'Done',
    memberAccessBadge: 'TOFUN • MEMBER ACCESS ONLY',
    authSubtitle: 'Sign in to your account or create a new account to access TOFUN.',
    tabLogin: 'Login',
    tabSignup: 'Sign Up',
    labelEmailOrPhone: 'Email or Phone Number',
    labelActivationCode: 'Activation Code',
    labelFullName: 'Full Name *',
    labelEmail: 'Email Address *',
    labelPhone: 'Phone Number *',
    labelAddress: 'Full Address *',
    labelNid: 'NID Card Number *',
    btnLoginSubmit: '✓ Login with Activation Code',
    btnVerifying: '⏳ Verifying...',
    btnSignupSubmit: '📩 Sign Up & Get Activation Code',
    btnSendingCode: '⏳ Sending code...',
    codeSentTitle: 'Activation Code Sent!',
    codeSentDesc: 'Your activation code has been sent to your email and phone:',
    yourCodeLabel: 'YOUR ACTIVATION CODE',
    btnCopyCode: 'Copy Code',
    btnLoginWithCode: 'Login with Code',
    supportLabel: 'Support:',
    accountBadgePill: 'TOFUN ACCOUNT',
    addressLabel: 'Address:',
    expiryLabel: 'Expires:',
    supportWhatsAppLabel: '💬 Support WhatsApp:',
    paymentNumberLabel: '💳 Payment Number:',
    nagodBkashNote: '(Nagad / bKash)',
    copyBtn: 'Copy',
    copiedTitle: '✓ Copied',
    emailLabelShort: '📧 Email:',
    phoneSmsLabel: '📱 Phone SMS:',
    liveTvGridTitle: '📺 Live TV',
    liveTvGridDesc: 'Showing all channels in grid layout',
    ottGridTitle: '🎬 OTT & Apps',
    ottGridDesc: 'Showing all OTT platforms in grid layout',
    homeScreenTitle: '🏠 Home Screen',
    accountLoginTooltip: 'Account Login / Sign Up',
    authFillFields: 'Please fill in your name, email, phone number, and address.',
    authInvalidEmail: 'Please enter a valid email address.',
    authInvalidPhone: 'Please enter a valid mobile number (at least 10 digits).',
    authDuplicateAccount: 'An account with this email or phone already exists. Please log in with your activation code.',
    authServerError: 'Could not connect to server & Admin Panel. Check internet and try again.',
    authSignupError: 'Failed to create account. Please try again.',
    authEnterCredentials: 'Please enter your email/phone number and activation code.',
    authRemovedError: 'Your account was removed by Admin. Contact support (01614703406).',
    authNotFoundError: 'Account not found in Customer Portal or invalid activation code. Please sign up or contact Admin.',
    authBlockedError: 'Your account has been blocked by Admin.',
    authExpiredErrorPrefix: 'Your subscription has expired:',
    authLoginSuccess: '✓ Login Successful',
    authLoginVerified: 'Activation Code Verified',
    authLoginError: 'Failed to log in. Please try again.',
    authLogoutTitle: 'Signed Out',
    authLogoutDesc: 'You have successfully signed out',
  },
  hi: {
    searchPlaceholder: 'चैनल, स्पोर्ट्स या मूवी खोजें...',
    searchResultsFor: 'खोज परिणाम:',
    clickToWatch: 'तुरंत देखने के लिए किसी भी चैनल पर क्लिक करें',
    noChannelsFound: 'कोई चैनल नहीं मिला। दूसरा शब्द खोजें।',
    login: 'लॉगिन',
    back: 'वापस',
    home: 'होम',
    tv: 'टीवी',
    ott: 'ओटीटी',
    remote: 'रिमोट',
    settings: 'सेटिंग्स',
    settingsTitle: 'सेटिंग्स और भाषा सेटअप',
    settingsBadge: 'TOFUN सेटिंग्स',
    langCountryTitle: 'भाषा और देश सेटअप',
    selectCountry: 'देश चुनें',
    selectLanguage: 'भाषा चुनें',
    countryChangedTitle: 'देश बदल दिया गया है',
    seeAll: 'सभी देखें ›',
    itemsUnit: 'आइटम',
    railPlayStore: 'प्ले स्टोर',
    railApps: 'ऐप्स',
    railWidgets: 'ओटीटी',
    railBd: 'बांग्लादेश टीवी',
    railIndia: 'इंडियन टीवी',
    railSports: 'स्पोर्ट्स',
    railMovies: 'मूवीज़',
    railNews: 'न्यूज़ 24/7',
    titleApps: 'एंड्रॉइड टीवी ऐप्स',
    titleWidgets: 'स्मार्ट ओटीटी प्लेटफॉर्म',
    titleBd: 'बांग्लादेशी लाइव टीवी',
    titleIndia: 'इंडियन लाइव टीवी',
    titleSports: 'लाइव स्पोर्ट्स और क्रिकेट',
    titleMovies: 'मूवीज़ और सिनेमा',
    titleNews: '24/7 ब्रेकिंग न्यूज़',
    deviceLayoutTitle: 'डिवाइस और डिस्प्ले लेआउट',
    devAuto: '⚡ ऑटो',
    autoDetectedLabel: 'ऑटो डिटेक्टेड:',
    devMobileName: 'मोबाइल',
    devTabletName: 'टैबलेट',
    devLaptopName: 'लैपटॉप',
    devPcName: 'पीसी',
    devTvName: 'टीवी',
    autoRotateTitle: '🔄 फ़ोन और टैबलेट ऑटो-रोटेट',
    autoRotateSub: 'डिवाइस घुमाने पर स्क्रीन अपने आप रोटेट होगी',
    onLabel: 'चालू ✓',
    offLabel: 'बंद',
    buffering: 'बफ़रिंग',
    channelGuide: 'चैनल गाइड',
    filterChannels: 'चैनल खोजें...',
    streamUnavailable: 'स्ट्रीम उपलब्ध नहीं है',
    streamOfflineDesc: 'यह चैनल अभी ऑफ़लाइन है, कृपया अगला चैनल देखें।',
    nextChannelBtn: 'अगला चैनल',
    webApp: 'वेब ऐप',
    directLiveStream: 'लाइव स्ट्रीम',
    separateWindow: 'नई विंडो',
    openInChrome: 'ब्राउज़र में खोलें',
    opening: 'खुल रहा है...',
    ytPlaceholder: 'कोई भी यूट्यूब लिंक पेस्ट करें या खोजें...',
    playSearch: 'प्ले / खोजें',
    openFull: 'पूरा खोलें',
    ottVerified: 'ऑफिशियल ओटीटी • फुल एचडी / 4K',
    ottOpenUse: 'खोलें और देखें',
    ottWatchLiveInApp: 'ऐप के अंदर लाइव देखें',
    ottCustomLinkPh: 'या कोई भी स्ट्रीम लिंक पेस्ट करें...',
    playBtn: 'प्ले करें',
    popularOtt: 'लोकप्रिय ओटीटी:',
    storeAll: '🌟 सभी ऐप्स',
    storeOtt: '🎬 ओटीटी और मूवीज़',
    storeLive: '📺 लाइव टीवी',
    storeMusic: '🎵 म्यूज़िक',
    storeTools: '🛠️ टूल्स',
    storeInstalled: '⬇️ इंस्टॉल किए गए',
    storeCustom: '➕ कस्टम ऐप',
    storeWeb: '🌐 प्ले स्टोर वेब',
    storeSearchPh: 'प्ले स्टोर में ऐप खोजें...',
    myAccount: 'मेरा अकाउंट',
    accountLogin: 'अकाउंट लॉगिन',
    createAccount: 'नया अकाउंट बनाएं',
    favChannels: 'पसंदीदा',
    totalChannels: 'कुल चैनल',
    logoutBtn: 'लॉगआउट',
    okBtn: 'ठीक है',
    memberAccessBadge: 'TOFUN • मेंबर एक्सेस',
    authSubtitle: 'TOFUN का उपयोग करने के लिए अपने अकाउंट में लॉगिन करें या नया अकाउंट बनाएं।',
    tabLogin: 'लॉगिन',
    tabSignup: 'साइन अप',
    labelEmailOrPhone: 'ईमेल या फ़ोन नंबर',
    labelActivationCode: 'एक्टिवेशन कोड',
    labelFullName: 'पूरा नाम *',
    labelEmail: 'ईमेल पता *',
    labelPhone: 'फ़ोन नंबर *',
    labelAddress: 'पूरा पता *',
    labelNid: 'एनआईडी कार्ड नंबर *',
    btnLoginSubmit: '✓ एक्टिवेशन कोड से लॉगिन करें',
    btnVerifying: '⏳ वेरिफाई हो रहा है...',
    btnSignupSubmit: '📩 साइन अप करें और कोड पाएं',
    btnSendingCode: '⏳ कोड भेजा जा रहा है...',
    codeSentTitle: 'एक्टिवेशन कोड भेज दिया गया है!',
    codeSentDesc: 'आपके ईमेल और फ़ोन नंबर पर एक्टिवेशन कोड भेज दिया गया है:',
    yourCodeLabel: 'आपका एक्टिवेशन कोड',
    btnCopyCode: 'कोड कॉपी करें',
    btnLoginWithCode: 'कोड से लॉगिन',
    supportLabel: 'सपोर्ट:',
    accountBadgePill: 'TOFUN अकाउंट',
    addressLabel: 'पता:',
    expiryLabel: 'समाप्ति तिथि:',
    supportWhatsAppLabel: '💬 सपोर्ट व्हाट्सएप:',
    paymentNumberLabel: '💳 पेमेंट नंबर:',
    nagodBkashNote: '(नगद/बिकाश)',
    copyBtn: 'कॉपी',
    copiedTitle: '✓ कॉपी हो गया',
    emailLabelShort: '📧 ईमेल:',
    phoneSmsLabel: '📱 फ़ोन एसएमएस:',
    liveTvGridTitle: '📺 लाइव टीवी',
    liveTvGridDesc: 'सभी चैनल ग्रिड लेआउट में दिखाए जा रहे हैं',
    ottGridTitle: '🎬 ओटीटी और ऐप्स',
    ottGridDesc: 'सभी ओटीटी प्लेटफॉर्म ग्रिड लेआउट में दिखाए जा रहे हैं',
    homeScreenTitle: '🏠 होम स्क्रीन',
    accountLoginTooltip: 'अकाउंट लॉगिन / साइन अप करें',
    authFillFields: 'कृपया नाम, ईमेल, फ़ोन नंबर और पता भरें।',
    authInvalidEmail: 'कृपया एक सही ईमेल पता दर्ज करें।',
    authInvalidPhone: 'कृपया सही मोबाइल नंबर दर्ज करें।',
    authDuplicateAccount: 'इस ईमेल या फ़ोन से पहले से अकाउंट है। एक्टिवेशन कोड से लॉगिन करें।',
    authServerError: 'सर्वर से कनेक्ट नहीं हो सका। इंटरनेट जांचें और फिर प्रयास करें।',
    authSignupError: 'अकाउंट बनाने में समस्या हुई। फिर प्रयास करें।',
    authEnterCredentials: 'कृपया ईमेल/फ़ोन और एक्टिवेशन कोड दर्ज करें।',
    authRemovedError: 'एडमिन द्वारा आपका अकाउंट हटा दिया गया है (01614703406)।',
    authNotFoundError: 'कस्टमर पोर्टल में अकाउंट नहीं मिला या कोड गलत है।',
    authBlockedError: 'आपका अकाउंट एडमिन द्वारा ब्लॉक कर दिया गया है।',
    authExpiredErrorPrefix: 'आपका सब्सक्रिप्शन समाप्त हो गया है:',
    authLoginSuccess: '✓ लॉगिन सफल',
    authLoginVerified: 'एक्टिवेशन कोड सत्यापित',
    authLoginError: 'लॉगिन में समस्या हुई। फिर प्रयास करें।',
    authLogoutTitle: 'लॉगआउट पूरा हुआ',
    authLogoutDesc: 'आप सफलतापूर्वक लॉगआउट हो गए हैं',
  },
  ar: {
    searchPlaceholder: 'ابحث عن القنوات أو الرياضة أو الأفلام...',
    searchResultsFor: 'نتائج البحث:',
    clickToWatch: 'انقر على أي قناة للمشاهدة فوراً',
    noChannelsFound: 'لم يتم العثور على قنوات.',
    login: 'دخول',
    back: 'رجوع',
    home: 'الرئيسية',
    tv: 'تلفاز',
    ott: 'منصات',
    remote: 'ريموت',
    settings: 'الإعدادات',
    settingsTitle: 'الإعدادات واللغة',
    settingsBadge: 'إعدادات TOFUN',
    langCountryTitle: 'إعداد اللغة والدولة',
    selectCountry: 'اختر الدولة',
    selectLanguage: 'اختر اللغة',
    countryChangedTitle: 'تم تغيير الدولة',
    seeAll: 'عرض الكل ›',
    itemsUnit: 'عنصر',
    railPlayStore: 'المتجر',
    railApps: 'التطبيقات',
    railWidgets: 'المنصات',
    railBd: 'قنوات بنغلاديش',
    railIndia: 'قنوات هندية',
    railSports: 'رياضة',
    railMovies: 'أفلام',
    railNews: 'أخبار 24/7',
    titleApps: 'تطبيقات التلفاز',
    titleWidgets: 'منصات البث الذكية',
    titleBd: 'قنوات بنغلاديش المباشرة',
    titleIndia: 'القنوات الهندية المباشرة',
    titleSports: 'الرياضة المباشرة',
    titleMovies: 'الأفلام والسينما',
    titleNews: 'أخبار عاجلة 24/7',
    deviceLayoutTitle: 'تخطيط الجهاز والشاشة',
    devAuto: '⚡ تلقائي',
    autoDetectedLabel: 'اكتشاف تلقائي:',
    devMobileName: 'جوال',
    devTabletName: 'تابلت',
    devLaptopName: 'لابتوب',
    devPcName: 'كمبيوتر',
    devTvName: 'تلفاز',
    autoRotateTitle: '🔄 التدوير التلقائي للجوال والتابلت',
    autoRotateSub: 'تدوير الشاشة تلقائياً عند قلب الجهاز',
    onLabel: 'مفعل ✓',
    offLabel: 'متوقف',
    buffering: 'جاري التحميل',
    channelGuide: 'دليل القنوات',
    filterChannels: 'بحث في القنوات...',
    streamUnavailable: 'البث غير متاح حالياً',
    streamOfflineDesc: 'هذه القناة غير متصلة حالياً.',
    nextChannelBtn: 'القناة التالية',
    webApp: 'تطبيق الويب',
    directLiveStream: 'بث مباشر',
    separateWindow: 'نافذة جديدة',
    openInChrome: 'فتح في المتصفح',
    opening: 'جاري الفتح...',
    ytPlaceholder: 'الصق رابط يوتيوب أو ابحث...',
    playSearch: 'تشغيل / بحث',
    openFull: 'فتح كامل',
    ottVerified: 'منصة رسمية • جودة عالية',
    ottOpenUse: 'فتح والمشاهدة الآن',
    ottWatchLiveInApp: 'مشاهدة البث المباشر هنا',
    ottCustomLinkPh: 'أو الصق رابط بث مباشر...',
    playBtn: 'تشغيل',
    popularOtt: 'منصات شائعة:',
    storeAll: '🌟 كل التطبيقات',
    storeOtt: '🎬 منصات وأفلام',
    storeLive: '📺 بث مباشر',
    storeMusic: '🎵 موسيقى',
    storeTools: '🛠️ أدوات',
    storeInstalled: '⬇️ المثبتة',
    storeCustom: '➕ تطبيق مخصص',
    storeWeb: '🌐 متجر التطبيقات',
    storeSearchPh: 'ابحث عن تطبيق...',
    myAccount: 'حسابي',
    accountLogin: 'تسجيل الدخول',
    createAccount: 'إنشاء حساب جديد',
    favChannels: 'المفضلة',
    totalChannels: 'كل القنوات',
    logoutBtn: 'تسجيل الخروج',
    okBtn: 'حسناً',
    memberAccessBadge: 'TOFUN • دخول الأعضاء فقط',
    authSubtitle: 'يرجى تسجيل الدخول إلى حسابك أو إنشاء حساب جديد لاستخدام TOFUN.',
    tabLogin: 'دخول',
    tabSignup: 'تسجيل جديد',
    labelEmailOrPhone: 'البريد الإلكتروني أو رقم الهاتف',
    labelActivationCode: 'رمز التفعيل',
    labelFullName: 'الاسم الكامل *',
    labelEmail: 'البريد الإلكتروني *',
    labelPhone: 'رقم الهاتف *',
    labelAddress: 'العنوان الكامل *',
    labelNid: 'رقم الهوية الوطنية *',
    btnLoginSubmit: '✓ تسجيل الدخول برمز التفعيل',
    btnVerifying: '⏳ جاري التحقق...',
    btnSignupSubmit: '📩 سجل واحصل على رمز التفعيل',
    btnSendingCode: '⏳ جاري إرسال الرمز...',
    codeSentTitle: 'تم إرسال رمز التفعيل!',
    codeSentDesc: 'تم إرسال رمز التفعيل إلى بريدك الإلكتروني وهاتفك:',
    yourCodeLabel: 'رمز التفعيل الخاص بك',
    btnCopyCode: 'نسخ الرمز',
    btnLoginWithCode: 'دخول بالرمز',
    supportLabel: 'الدعم:',
    accountBadgePill: 'حساب TOFUN',
    addressLabel: 'العنوان:',
    expiryLabel: 'تاريخ الانتهاء:',
    supportWhatsAppLabel: '💬 واتساب الدعم:',
    paymentNumberLabel: '💳 رقم الدفع:',
    nagodBkashNote: '(نغد / بكاش)',
    copyBtn: 'نسخ',
    copiedTitle: '✓ تم النسخ',
    emailLabelShort: '📧 البريد:',
    phoneSmsLabel: '📱 رسالة الهاتف:',
    liveTvGridTitle: '📺 بث مباشر',
    liveTvGridDesc: 'عرض جميع القنوات في شبكة',
    ottGridTitle: '🎬 المنصات والتطبيقات',
    ottGridDesc: 'عرض جميع المنصات في شبكة',
    homeScreenTitle: '🏠 الشاشة الرئيسية',
    accountLoginTooltip: 'تسجيل الدخول أو إنشاء حساب',
    authFillFields: 'يرجى ملء الاسم والبريد الإلكتروني ورقم الهاتف والعنوان.',
    authInvalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
    authInvalidPhone: 'يرجى إدخال رقم هاتف صحيح.',
    authDuplicateAccount: 'يوجد حساب مسجل بهذا البريد أو الهاتف بالفعل.',
    authServerError: 'تعذر الاتصال بالخادم. يرجى التحقق من الإنترنت والمحاولة مرة أخرى.',
    authSignupError: 'تعذر إنشاء الحساب. حاول مرة أخرى.',
    authEnterCredentials: 'يرجى إدخال البريد/الهاتف ورمز التفعيل.',
    authRemovedError: 'تم حذف حسابك من لوحة الإدارة (01614703406).',
    authNotFoundError: 'الحساب غير موجود أو رمز التفعيل غير صحيح.',
    authBlockedError: 'تم حظر حسابك من قبل الإدارة.',
    authExpiredErrorPrefix: 'انتهت صلاحية اشتراكك:',
    authLoginSuccess: '✓ تم تسجيل الدخول بنجاح',
    authLoginVerified: 'تم التحقق من رمز التفعيل',
    authLoginError: 'حدث خطأ أثناء تسجيل الدخول.',
    authLogoutTitle: 'تم تسجيل الخروج',
    authLogoutDesc: 'تم تسجيل خروجك بنجاح',
  },
  ur: {
    searchPlaceholder: 'چینلز، کھیل یا فلمیں تلاش کریں...',
    searchResultsFor: 'تلاش کے نتائج:',
    clickToWatch: 'فوری دیکھنے کے لیے کسی بھی چینل پر کلک کریں',
    noChannelsFound: 'کوئی چینل نہیں ملا۔',
    login: 'لاگ ان',
    back: 'واپس',
    home: 'ہوم',
    tv: 'ٹی وی',
    ott: 'او ٹی ٹی',
    remote: 'ریموٹ',
    settings: 'سیٹنگز',
    settingsTitle: 'سیٹنگز اور زبان سیٹ اپ',
    settingsBadge: 'TOFUN سیٹنگز',
    langCountryTitle: 'زبان اور ملک سیٹ اپ',
    selectCountry: 'ملک منتخب کریں',
    selectLanguage: 'زبان منتخب کریں',
    countryChangedTitle: 'ملک تبدیل ہو گیا',
    seeAll: 'سب دیکھیں ›',
    itemsUnit: 'آئٹمز',
    railPlayStore: 'پلے اسٹور',
    railApps: 'ایپس',
    railWidgets: 'او ٹی ٹی',
    railBd: 'بنگلہ دیش ٹی وی',
    railIndia: 'انڈین ٹی وی',
    railSports: 'اسپورٹس',
    railMovies: 'فلمیں',
    railNews: 'نیوز 24/7',
    titleApps: 'اینڈرائیڈ ٹی وی ایپس',
    titleWidgets: 'اسمارٹ او ٹی ٹی پلیٹ فارمز',
    titleBd: 'بنگلہ دیشی لائیو ٹی وی',
    titleIndia: 'انڈین لائیو ٹی وی',
    titleSports: 'لائیو اسپورٹس اور کرکٹ',
    titleMovies: 'فلمیں اور سنیما',
    titleNews: '24/7 بریکنگ نیوز',
    deviceLayoutTitle: 'ڈیوائس اور ڈسپلے لے آؤٹ',
    devAuto: '⚡ آٹو',
    autoDetectedLabel: 'آٹو ڈیٹیکٹ:',
    devMobileName: 'موبائل',
    devTabletName: 'ٹیبلیٹ',
    devLaptopName: 'لیپ ٹاپ',
    devPcName: 'پی سی',
    devTvName: 'ٹی وی',
    autoRotateTitle: '🔄 فون اور ٹیبلیٹ آٹو روٹیٹ',
    autoRotateSub: 'ڈیوائس گھمانے پر اسکرین خودکار روٹیٹ ہوگی',
    onLabel: 'آن ✓',
    offLabel: 'آف',
    buffering: 'لوڈ ہو رہا ہے',
    channelGuide: 'چینل گائیڈ',
    filterChannels: 'چینل تلاش کریں...',
    streamUnavailable: 'اسٹریم دستیاب نہیں',
    streamOfflineDesc: 'یہ چینل فی الحال آف لائن ہے۔',
    nextChannelBtn: 'اگلا چینل',
    webApp: 'ویب ایپ',
    directLiveStream: 'لائیو اسٹریم',
    separateWindow: 'نئی ونڈو',
    openInChrome: 'براؤزر میں کھولیں',
    opening: 'کھل رہا ہے...',
    ytPlaceholder: 'کوئی بھی یوٹیوب لنک پیسٹ کریں یا تلاش کریں...',
    playSearch: 'پلے / تلاش',
    openFull: 'مکمل کھولیں',
    ottVerified: 'آفیشل او ٹی ٹی • ایچ ڈی / 4K',
    ottOpenUse: 'کھولیں اور دیکھیں',
    ottWatchLiveInApp: 'ایپ کے اندر لائیو دیکھیں',
    ottCustomLinkPh: 'یا کوئی بھی اسٹریم لنک پیسٹ کریں...',
    playBtn: 'پلے کریں',
    popularOtt: 'مقبول او ٹی ٹی:',
    storeAll: '🌟 تمام ایپس',
    storeOtt: '🎬 او ٹی ٹی اور فلمیں',
    storeLive: '📺 لائیو ٹی وی',
    storeMusic: '🎵 میوزک',
    storeTools: '🛠️ ٹولز',
    storeInstalled: '⬇️ انسٹال شدہ',
    storeCustom: '➕ کسٹم ایپ',
    storeWeb: '🌐 پلے اسٹور ویب',
    storeSearchPh: 'پلے اسٹور میں ایپ تلاش کریں...',
    myAccount: 'میرا اکاؤنٹ',
    accountLogin: 'اکاؤنٹ لاگ ان',
    createAccount: 'نیا اکاؤنٹ بنائیں',
    favChannels: 'پسندیدہ',
    totalChannels: 'کل چینلز',
    logoutBtn: 'لاگ آؤٹ',
    okBtn: 'ٹھیک ہے',
    memberAccessBadge: 'TOFUN • ممبر ایکسیس',
    authSubtitle: 'TOFUN استعمال کرنے کے لیے اپنے اکاؤنٹ میں لاگ ان کریں یا نیا اکاؤنٹ بنائیں۔',
    tabLogin: 'لاگ ان',
    tabSignup: 'سائن اپ',
    labelEmailOrPhone: 'ای میل یا فون نمبر',
    labelActivationCode: 'ایکٹیویشن کوڈ',
    labelFullName: 'مکمل نام *',
    labelEmail: 'ای میل ایڈریس *',
    labelPhone: 'فون نمبر *',
    labelAddress: 'مکمل پتہ *',
    labelNid: 'شناختی کارڈ نمبر *',
    btnLoginSubmit: '✓ ایکٹیویشن کوڈ کے ساتھ لاگ ان کریں',
    btnVerifying: '⏳ تصدیق ہو رہی ہے...',
    btnSignupSubmit: '📩 سائن اپ کریں اور کوڈ حاصل کریں',
    btnSendingCode: '⏳ کوڈ بھیجا جا رہا ہے...',
    codeSentTitle: 'ایکٹیویشن کوڈ بھیج دیا گیا ہے!',
    codeSentDesc: 'آپ کے ای میل اور فون نمبر پر ایکٹیویشن کوڈ بھیج دیا گیا ہے:',
    yourCodeLabel: 'آپ کا ایکٹیویشن کوڈ',
    btnCopyCode: 'کوڈ کاپی کریں',
    btnLoginWithCode: 'کوڈ سے لاگ ان',
    supportLabel: 'سپورٹ:',
    accountBadgePill: 'TOFUN اکاؤنٹ',
    addressLabel: 'پتہ:',
    expiryLabel: 'معیاد:',
    supportWhatsAppLabel: '💬 سپورٹ واٹس ایپ:',
    paymentNumberLabel: '💳 ادائیگی نمبر:',
    nagodBkashNote: '(نقد / بکاش)',
    copyBtn: 'کاپی',
    copiedTitle: '✓ کاپی ہو گیا',
    emailLabelShort: '📧 ای میل:',
    phoneSmsLabel: '📱 فون ایس ایم ایس:',
    liveTvGridTitle: '📺 لائیو ٹی وی',
    liveTvGridDesc: 'تمام چینلز گرڈ لے آؤٹ میں دکھائے جا رہے ہیں',
    ottGridTitle: '🎬 او ٹی ٹی اور ایپس',
    ottGridDesc: 'تمام او ٹی ٹی پلیٹ فارمز گرڈ لے آؤٹ میں دکھائے جا رہے ہیں',
    homeScreenTitle: '🏠 ہوم اسکرین',
    accountLoginTooltip: 'اکاؤنٹ لاگ ان / سائن اپ کریں',
    authFillFields: 'براہ کرم نام، ای میل، فون نمبر اور پتہ درج کریں۔',
    authInvalidEmail: 'براہ کرم درست ای میل ایڈریس درج کریں۔',
    authInvalidPhone: 'براہ کرم درست موبائل نمبر درج کریں۔',
    authDuplicateAccount: 'اس ای میل یا فون پر پہلے ہی اکاؤنٹ موجود ہے۔',
    authServerError: 'سرور سے رابطہ نہیں ہو سکا۔ انٹرنیٹ چیک کریں۔',
    authSignupError: 'اکاؤنٹ بنانے میں مسئلہ پیش آیا۔ دوبارہ کوشش کریں۔',
    authEnterCredentials: 'براہ کرم ای میل/فون اور ایکٹیویشن کوڈ درج کریں۔',
    authRemovedError: 'ایڈمن نے آپ کا اکاؤنٹ ہٹا دیا ہے (01614703406)۔',
    authNotFoundError: 'کسٹمر پورٹل میں اکاؤنٹ نہیں ملا یا کوڈ غلط ہے۔',
    authBlockedError: 'ایڈمن نے آپ کا اکاؤنٹ بلاک کر دیا ہے۔',
    authExpiredErrorPrefix: 'آپ کی سبسکرپشن ختم ہو گئی ہے:',
    authLoginSuccess: '✓ لاگ ان کامیاب',
    authLoginVerified: 'ایکٹیویشن کوڈ کی تصدیق ہوگئی',
    authLoginError: 'لاگ ان کرنے میں مسئلہ پیش آیا۔',
    authLogoutTitle: 'لاگ آؤٹ مکمل',
    authLogoutDesc: 'آپ کامیابی سے سائن آؤٹ ہو گئے ہیں',
  },
};

export type DeviceMode = 'auto' | 'mobile' | 'tablet' | 'laptop' | 'desktop' | 'tv';
export type ActiveDeviceType = 'mobile' | 'tablet' | 'laptop' | 'desktop' | 'tv';

function useDeviceLayout() {
  const [deviceOverride, setDeviceOverride] = useState<DeviceMode>('auto');

  const [autoRotate, setAutoRotate] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('sazib_auto_rotate');
      if (saved !== null) return saved === 'true';
    } catch {}
    return true; // Default ON for phones and tablets
  });

  const [windowWidth, setWindowWidth] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1280));
  const [windowHeight, setWindowHeight] = useState(() => (typeof window !== 'undefined' ? window.innerHeight : 720));

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      setWindowHeight(window.innerHeight);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('orientationchange', handleResize, { passive: true });
    if (typeof window !== 'undefined' && window.screen && window.screen.orientation) {
      window.screen.orientation.addEventListener('change', handleResize);
    }

    // When auto-rotate is enabled, unlock orientation lock so phone/tablet rotates freely
    if (autoRotate && typeof screen !== 'undefined' && screen.orientation && screen.orientation.unlock) {
      try {
        screen.orientation.unlock();
      } catch {}
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      if (typeof window !== 'undefined' && window.screen && window.screen.orientation) {
        window.screen.orientation.removeEventListener('change', handleResize);
      }
    };
  }, [autoRotate]);

  const toggleAutoRotate = useCallback(() => {
    setAutoRotate(prev => {
      const next = !prev;
      try {
        localStorage.setItem('sazib_auto_rotate', String(next));
      } catch {}
      if (next && typeof screen !== 'undefined' && screen.orientation && screen.orientation.unlock) {
        try {
          screen.orientation.unlock();
        } catch {}
      }
      return next;
    });
  }, []);

  const manualRotate = useCallback(() => {
    try {
      if (typeof screen !== 'undefined' && screen.orientation) {
        const isCurrentPortrait = window.innerHeight > window.innerWidth;
        if (isCurrentPortrait) {
          if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().then(() => {
              (screen.orientation as any).lock?.('landscape').catch(() => {});
            }).catch(() => {
              (screen.orientation as any).lock?.('landscape').catch(() => {});
            });
          } else {
            (screen.orientation as any).lock?.('landscape').catch(() => {});
          }
        } else {
          (screen.orientation as any).lock?.('portrait').catch(() => {
            screen.orientation.unlock?.();
          });
        }
      }
    } catch {}
  }, []);

  const detectedType = useMemo((): ActiveDeviceType => {
    if (typeof window === 'undefined') return 'desktop';
    const ua = navigator.userAgent.toLowerCase();
    const isTV = ua.includes('googletv') || ua.includes('android tv') || ua.includes('smarttv') || 
                 ua.includes('tizen') || ua.includes('webos') || ua.includes('netcast') || 
                 ua.includes('large screen') || ua.includes('appletv') || ua.includes('mibox') || ua.includes('firetv');
    if (isTV) return 'tv';
    
    const minDim = Math.min(windowWidth, windowHeight);
    const maxDim = Math.max(windowWidth, windowHeight);

    if (minDim < 600 && maxDim < 960) return 'mobile';
    if (minDim <= 840 && maxDim <= 1366) return 'tablet';
    if (windowWidth <= 1440) return 'laptop';
    if (windowWidth >= 1680) return 'tv';
    return 'desktop';
  }, [windowWidth, windowHeight]);

  const activeDevice = deviceOverride === 'auto' ? detectedType : deviceOverride;

  const updateDeviceMode = useCallback((mode: DeviceMode) => {
    setDeviceOverride(mode);
    try {
      localStorage.setItem('sazib_device_mode', mode);
    } catch {}
  }, []);

  return {
    activeDevice,
    detectedType,
    deviceOverride,
    updateDeviceMode,
    autoRotate,
    toggleAutoRotate,
    manualRotate,
    windowWidth,
    windowHeight,
    isMobile: activeDevice === 'mobile',
    isTablet: activeDevice === 'tablet',
    isLaptop: activeDevice === 'laptop',
    isDesktop: activeDevice === 'desktop',
    isTV: activeDevice === 'tv',
  };
}

export default function App() {
  const [channels, setChannels] = useState<Channel[]>(() => {
    try {
      const storedVersion = localStorage.getItem('sb-channels-version');
      const stored = localStorage.getItem('sb-channels');
      if (stored && storedVersion === CHANNELS_VERSION) {
        const parsed = JSON.parse(stored);
        if (
          Array.isArray(parsed) &&
          parsed.length >= 20 &&
          parsed.some((c: Channel) => c.name.toLowerCase().includes('somoy'))
        ) {
          return parsed;
        }
      }
    } catch {
      // fallback
    }
    try {
      localStorage.setItem('sb-channels-version', CHANNELS_VERSION);
      localStorage.setItem('sb-channels', JSON.stringify(DEFAULT_CHANNELS));
    } catch {}
    return DEFAULT_CHANNELS;
  });

  // Live Admin Control Panel Sync (https://tofun-admin.vercel.app/)
  const [adminControl, setAdminControl] = useState<{
    maintenanceMode: boolean;
    maintenanceMessage: string;
    masterStreaming: boolean;
    announcementEnabled: boolean;
    announcementText: string;
    supportContact: string;
  }>({
    maintenanceMode: false,
    maintenanceMessage: 'TOFUN is under scheduled maintenance. We will be back shortly!',
    masterStreaming: true,
    announcementEnabled: false,
    announcementText: '',
    supportContact: ''
  });

  // Live Top Advertising Banner / Video Ad (Controlled from Admin Panel — Single or Multi-Ad Animated Carousel)
  type LiveAdItem = {
    id: string;
    active?: boolean;
    type: 'banner' | 'video' | 'promo';
    title: string;
    subtitle: string;
    mediaUrl: string;
    clickUrl: string;
    ctaText: string;
  };
  type LiveAdConfig = {
    enabled: boolean;
    type: 'banner' | 'video' | 'promo';
    title: string;
    subtitle: string;
    mediaUrl: string;
    clickUrl: string;
    ctaText: string;
    height: 'compact' | 'medium' | 'large';
    widthPercent?: number;
    heightPx?: number;
    titleSize?: number;
    subtitleSize?: number;
    animation?: 'none' | 'pulse-glow' | 'slide-in' | 'zoom-breathe' | 'shimmer' | 'bounce-soft' | 'marquee-text';
    transitionStyle?: 'slide' | 'fade' | 'zoom' | 'flip';
    slideIntervalSec?: number;
    ads?: LiveAdItem[];
    dismissible: boolean;
    muted: boolean;
    updatedAt?: string;
  };
  const [liveAd, setLiveAd] = useState<LiveAdConfig>({
    enabled: false,
    type: 'banner',
    title: '',
    subtitle: '',
    mediaUrl: '',
    clickUrl: '',
    ctaText: 'বিস্তারিত দেখুন',
    height: 'medium',
    widthPercent: 100,
    heightPx: 150,
    titleSize: 18,
    subtitleSize: 13,
    animation: 'pulse-glow',
    transitionStyle: 'slide',
    slideIntervalSec: 5,
    ads: [],
    dismissible: true,
    muted: true
  });
  const [adDismissedAt, setAdDismissedAt] = useState<string>('');
  const [adSlideIdx, setAdSlideIdx] = useState<number>(0);
  const [adPaused, setAdPaused] = useState<boolean>(false);

  const activeAdSlides = useMemo<LiveAdItem[]>(() => {
    if (!liveAd.enabled) return [];
    const list = Array.isArray(liveAd.ads) ? liveAd.ads.filter(a => a && a.active !== false) : [];
    if (list.length > 0) return list;
    if (liveAd.mediaUrl || liveAd.title) {
      return [{
        id: 'single-ad',
        active: true,
        type: liveAd.type || 'banner',
        title: liveAd.title || '',
        subtitle: liveAd.subtitle || '',
        mediaUrl: liveAd.mediaUrl || '',
        clickUrl: liveAd.clickUrl || '',
        ctaText: liveAd.ctaText || 'বিস্তারিত দেখুন'
      }];
    }
    return [];
  }, [liveAd]);

  useEffect(() => {
    if (!liveAd.enabled || activeAdSlides.length <= 1 || adPaused) return;
    const ms = Math.max(3, Math.min(30, Number(liveAd.slideIntervalSec) || 5)) * 1000;
    const tmr = setInterval(() => {
      setAdSlideIdx(prev => (prev + 1) % activeAdSlides.length);
    }, ms);
    return () => clearInterval(tmr);
  }, [liveAd.enabled, liveAd.slideIntervalSec, activeAdSlides.length, adPaused]);

  useEffect(() => {
    let cancelled = false;
    const fetchLiveAd = async () => {
      try {
        const res = await fetch(`${SAZIB_API_BASE}/api/ads?t=${Date.now()}`, { cache: 'no-store' });
        if (res.ok && !cancelled) {
          const data = await res.json();
          if (data && data.advertising) {
            setLiveAd(prev => ({ ...prev, ...data.advertising }));
            return;
          }
        }
      } catch {}
    };
    fetchLiveAd();
    const adTimer = setInterval(fetchLiveAd, 15000);
    window.addEventListener('focus', fetchLiveAd);
    window.addEventListener('online', fetchLiveAd);
    return () => {
      cancelled = true;
      clearInterval(adTimer);
      window.removeEventListener('focus', fetchLiveAd);
      window.removeEventListener('online', fetchLiveAd);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const syncFromAdminPanel = async () => {
      const ts = Date.now();
      try {
        const ctrlRes = await fetch(`${ADMIN_CONTROL_URL}?t=${ts}`, { cache: 'no-store' });
        if (ctrlRes.ok && !cancelled) {
          const ctrlData = await ctrlRes.json();
          if (ctrlData && typeof ctrlData === 'object') {
            setAdminControl(prev => ({ ...prev, ...ctrlData }));
            if (ctrlData.advertising) {
              setLiveAd(prev => (!prev.updatedAt ? { ...prev, ...ctrlData.advertising } : prev));
            }
          }
        }
      } catch {
        // offline fallback
      }
      try {
        const chRes = await fetch(`${ADMIN_CHANNELS_URL}?t=${ts}`, { cache: 'no-store' });
        if (chRes.ok && !cancelled) {
          const chData = await chRes.json();
          if (Array.isArray(chData) && chData.length > 0) {
            const activeOnly: Channel[] = chData
              .filter((c: any) => c && c.active !== false && c.url)
              .map((c: any, idx: number) => ({
                id: c.id || `admin-ch-${idx}`,
                name: c.name || 'Unnamed Channel',
                url: c.url,
                group: c.group || c.category || 'General',
                logo: c.logo || '',
                ...(c.webUrl ? { webUrl: c.webUrl } : {})
              }));
            if (activeOnly.length > 0) {
              setChannels(activeOnly);
              try {
                localStorage.setItem('sb-channels-version', CHANNELS_VERSION);
                localStorage.setItem('sb-channels', JSON.stringify(activeOnly));
              } catch {}
            }
          }
        }
      } catch {
        // offline fallback
      }
    };
    syncFromAdminPanel();
    const interval = setInterval(syncFromAdminPanel, 20000);
    window.addEventListener('focus', syncFromAdminPanel);
    window.addEventListener('online', syncFromAdminPanel);
    return () => {
      cancelled = true;
      clearInterval(interval);
      window.removeEventListener('focus', syncFromAdminPanel);
      window.removeEventListener('online', syncFromAdminPanel);
    };
  }, []);

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('sb-favs') || '[]');
    } catch {
      return [];
    }
  });

  const [active, setActive] = useState<Channel | null>(null);
  const [query, setQuery] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [showMobileConnect, setShowMobileConnect] = useState(false);

  // Sazib TV Activation-Code Account Authentication System State
  type SazibAccount = {
    id: string;
    name: string;
    identifier: string;
    email: string;
    phone: string;
    address: string;
    nid: string;
    activationCode: string;
    plan?: string;
    expiresAt?: string;
    createdAt: string;
  };
  const [currentUser, setCurrentUser] = useState<SazibAccount | null>(() => {
    try {
      const saved = localStorage.getItem('sazib_tv_current_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [activeCategoryRail, setActiveCategoryRail] = useState<string | null>(null);
  const [appLanguage, setAppLanguage] = useState<AppLanguage>(() => {
    try {
      const saved = localStorage.getItem('sazib_tv_language') as AppLanguage | null;
      if (saved && ['bn', 'en', 'hi', 'ar', 'ur'].includes(saved)) return saved;
    } catch {}
    return 'bn';
  });
  const [appCountry, setAppCountry] = useState<string>(() => {
    try {
      return localStorage.getItem('sazib_tv_country') || 'BD';
    } catch {
      return 'BD';
    }
  });
  const t = UI_TEXT[appLanguage];
  useEffect(() => {
    try { document.documentElement.lang = appLanguage; } catch {}
  }, [appLanguage]);
  const activeCountryObj = useMemo(() => APP_COUNTRIES.find(c => c.code === appCountry) || APP_COUNTRIES[0], [appCountry]);
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login');
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPhone, setAuthPhone] = useState('');
  const [authAddress, setAuthAddress] = useState('');
  const [authNid, setAuthNid] = useState('');
  const [authIdentifier, setAuthIdentifier] = useState('');
  const [authActivationCode, setAuthActivationCode] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSending, setAuthSending] = useState(false);
  const [signupResult, setSignupResult] = useState<{
    name: string;
    email: string;
    phone: string;
    activationCode: string;
    emailDispatched: boolean;
    smsDispatched: boolean;
  } | null>(null);

  const device = useDeviceLayout();
  const detectedDeviceLabel =
    device.detectedType === 'mobile'
      ? t.devMobileName
      : device.detectedType === 'tablet'
        ? t.devTabletName
        : device.detectedType === 'laptop'
          ? t.devLaptopName
          : device.detectedType === 'tv'
            ? t.devTvName
            : t.devPcName;
  const [xtream, setXtream] = useState<XtreamConfig>({ host: '', username: '', password: '' });
  const [message, setMessage] = useState('');
  const [currentTime, setCurrentTime] = useState('');
  const [copied, setCopied] = useState(false);

  // Mobile Remote Connection info (Initialized immediately with LAN IP from URL params or default)
  const queryParams = new URLSearchParams(window.location.search);
  const initialMobileUrl = queryParams.get('mobileUrl') || 'http://192.168.0.4:8989';
  const initialMobileIp = queryParams.get('mobileIp') || '192.168.0.4';

  const [mobileInfo, setMobileInfo] = useState<{ ip: string; port: number; url: string }>({
    ip: initialMobileIp,
    port: 8989,
    url: initialMobileUrl
  });
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');

  const generateQR = useCallback(async (targetUrl: string) => {
    try {
      const qr = await QRCode.toDataURL(targetUrl, {
        width: 340,
        margin: 2,
        color: { dark: '#060b18', light: '#ffffff' },
        errorCorrectionLevel: 'M'
      });
      setQrCodeDataUrl(qr);
    } catch {
      setQrCodeDataUrl(`https://api.qrserver.com/v1/create-qr-code/?size=340x340&data=${encodeURIComponent(targetUrl)}`);
    }
  }, []);

  // Player state
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [streamError, setStreamError] = useState(false);
  const [isLoadingStream, setIsLoadingStream] = useState(false);
  const [playerOsd, setPlayerOsd] = useState<{ title: string; sub?: string; logo?: string } | null>(null);
  const [showQuickDrawer, setShowQuickDrawer] = useState(false);
  const [drawerQuery, setDrawerQuery] = useState('');
  const osdTimerRef = useRef<any>(null);

  const showOsd = useCallback((title: string, sub?: string, logo?: string) => {
    setPlayerOsd({ title, sub, logo });
    if (osdTimerRef.current) clearTimeout(osdTimerRef.current);
    osdTimerRef.current = setTimeout(() => setPlayerOsd(null), 3000);
  }, []);

  // Virtual Air Mouse Cursor (controlled via Smartphone Remote)
  const [virtualCursor, setVirtualCursor] = useState<{ x: number; y: number; visible: boolean; isClicking: boolean }>({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 600,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 400,
    visible: false,
    isClicking: false
  });
  const cursorHideTimerRef = useRef<any>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const playerOverlayRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Focus item for Leanback Keyboard / Remote Navigation
  const [focusedId, setFocusedId] = useState<string>('app-netflix');

  // Google Account & Authentication State
  const [googleUser, setGoogleUser] = useState<{ name: string; email: string } | null>(() => {
    try {
      const saved = localStorage.getItem('sazib_tv_google_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleInputEmail, setGoogleInputEmail] = useState('');
  const [googleInputName, setGoogleInputName] = useState('');

  // Google Play Store Hub State & Direct App Installation Engine
  const [showPlayStoreHub, setShowPlayStoreHub] = useState(false);
  const [storeCategory, setStoreCategory] = useState<string>('all');
  const [storeSearch, setStoreSearch] = useState<string>('');
  const [installingAppId, setInstallingAppId] = useState<string | null>(null);
  const [installProgress, setInstallProgress] = useState<number>(0);

  const [installedAppIds, setInstalledAppIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('sazib_tv_installed_apps');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return [
      'app-netflix', 'app-youtube', 'app-prime', 'app-spotify',
      'app-fastcast', 'app-player', 'app-chorki', 'app-toffee',
      'app-hoichoi', 'app-zee5', 'app-bongo'
    ];
  });

  const [customApps, setCustomApps] = useState<StoreCatalogApp[]>(() => {
    try {
      const saved = localStorage.getItem('sazib_tv_custom_apps');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Custom App Form inputs
  const [customAppName, setCustomAppName] = useState('');
  const [customAppUrl, setCustomAppUrl] = useState('');
  const [customAppCategory, setCustomAppCategory] = useState<'ott' | 'live' | 'music' | 'tools'>('ott');
  const [customAppRow, setCustomAppRow] = useState<'apps' | 'widgets'>('apps');

  // All store apps + custom installed apps
  const allStoreAndCustom = useMemo(() => [...ALL_STORE_APPS, ...customApps], [customApps]);

  const featuredAppsRow1 = useMemo(() => {
    return allStoreAndCustom.filter(a => a.row === 'apps' && installedAppIds.includes(a.id));
  }, [allStoreAndCustom, installedAppIds]);

  const featuredAppsRow2 = useMemo(() => {
    return allStoreAndCustom.filter(a => a.row === 'widgets' && installedAppIds.includes(a.id));
  }, [allStoreAndCustom, installedAppIds]);

  // Actions for Store Installation
  const installStoreApp = useCallback((app: StoreCatalogApp) => {
    setInstallingAppId(app.id);
    setInstallProgress(25);
    setTimeout(() => {
      setInstallProgress(65);
      setTimeout(() => {
        setInstallProgress(100);
        setInstalledAppIds(prev => {
          const next = prev.includes(app.id) ? prev : [...prev, app.id];
          localStorage.setItem('sazib_tv_installed_apps', JSON.stringify(next));
          return next;
        });
        setInstallingAppId(null);
        setInstallProgress(0);
        showOsd('✓ ' + app.name + ' ইনস্টল হয়েছে', 'টিভি হোমস্ক্রিনে যুক্ত করা হয়েছে', app.logo);
      }, 500);
    }, 400);
  }, [showOsd]);

  const uninstallStoreApp = useCallback((appId: string, appName: string) => {
    setInstalledAppIds(prev => {
      const next = prev.filter(id => id !== appId);
      localStorage.setItem('sazib_tv_installed_apps', JSON.stringify(next));
      return next;
    });
    showOsd('🗑️ ' + appName + ' আনইনস্টল হয়েছে', 'টিভি হোমস্ক্রিন থেকে সরানো হয়েছে');
  }, [showOsd]);

  const handleInstallCustomApp = useCallback(() => {
    if (!customAppName.trim() || !customAppUrl.trim()) return;
    const newId = 'custom-' + Date.now();
    const newApp: StoreCatalogApp = {
      id: newId,
      name: customAppName.trim(),
      subtitle: 'Custom Installed App',
      developer: 'User Installed',
      category: customAppCategory,
      categoryLabel: customAppCategory === 'ott' ? 'ওটিটি' : customAppCategory === 'music' ? 'মিউজিক' : 'টুলস',
      rating: 5.0,
      downloads: 'Custom',
      size: '15 MB',
      logo: '',
      bgColor: '#162447',
      textColor: '#ffffff',
      webUrl: customAppUrl.trim().startsWith('http') ? customAppUrl.trim() : 'https://' + customAppUrl.trim(),
      description: 'ব্যবহারকারী কর্তৃক ইনস্টলকৃত কাস্টম ওয়েব অ্যাপ।',
      row: customAppRow
    };
    setCustomApps(prev => {
      const next = [...prev, newApp];
      localStorage.setItem('sazib_tv_custom_apps', JSON.stringify(next));
      return next;
    });
    setInstalledAppIds(prev => {
      const next = [...prev, newId];
      localStorage.setItem('sazib_tv_installed_apps', JSON.stringify(next));
      return next;
    });
    setCustomAppName('');
    setCustomAppUrl('');
    setStoreCategory('installed');
    showOsd('✓ ' + newApp.name + ' ইনস্টল হয়েছে', 'টিভি হোমস্ক্রিনে যুক্ত করা হয়েছে');
  }, [customAppName, customAppUrl, customAppCategory, customAppRow, showOsd]);

  const handleGoogleLogout = useCallback(() => {
    setGoogleUser(null);
    localStorage.removeItem('sazib_tv_google_user');
    showOsd('গুগল অ্যাকাউন্ট সাইন আউট', 'প্লে স্টোর থেকে সাইন আউট সম্পন্ন');
    setShowGoogleModal(false);
  }, [showOsd]);

  const handleSaveGoogleUser = useCallback(() => {
    const email = googleInputEmail.trim() || 'user@gmail.com';
    const name = googleInputName.trim() || email.split('@')[0];
    const user = { name, email };
    setGoogleUser(user);
    localStorage.setItem('sazib_tv_google_user', JSON.stringify(user));
    setShowGoogleModal(false);
    showOsd('✓ গুগল প্লে কানেক্টেড', email);
  }, [googleInputEmail, googleInputName, showOsd]);

  const handleAccountSignup = useCallback(async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setAuthError('');
    const name = authName.trim();
    const email = authEmail.trim().toLowerCase();
    const phone = authPhone.trim();
    const address = authAddress.trim();
    const nid = '';

    if (!name || !email || !phone || !address) {
      setAuthError(t.authFillFields);
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setAuthError(t.authInvalidEmail);
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setAuthError(t.authInvalidPhone);
      return;
    }

    setAuthSending(true);
    try {
      const existingRaw = localStorage.getItem('sazib_tv_accounts_v2');
      const accounts: SazibAccount[] = existingRaw ? JSON.parse(existingRaw) : [];
      if (accounts.some(acc => acc.email === email || acc.phone === phone)) {
        setAuthError(t.authDuplicateAccount);
        setAuthSending(false);
        return;
      }

      const activationCode = `TFN-${Math.floor(100000 + Math.random() * 900000)}`;
      const newAcc: SazibAccount = {
        id: 'usr-' + Date.now(),
        name,
        identifier: phone,
        email,
        phone,
        address,
        nid,
        activationCode,
        plan: 'Active Member',
        createdAt: new Date().toLocaleDateString()
      };

      // Register customer in unified /api/customers endpoint & dispatch Email/SMS
      let emailDispatched = false;
      let smsDispatched = false;
      let serverRegistered = false;
      let serverCustomer: any = null;
      try {
        const res = await fetch(`${SAZIB_API_BASE}/api/customers`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: newAcc.id, name, email, phone, address, nid, activationCode, platform: APP_PLATFORM })
        });
        if (res.ok) {
          const d = await res.json();
          if (d && d.success) {
            serverRegistered = true;
            serverCustomer = d.customer || newAcc;
            emailDispatched = !!d.emailDispatched;
            smsDispatched = !!d.smsDispatched;
          }
        }
      } catch {
        serverRegistered = false;
      }

      if (!serverRegistered) {
        setAuthError(t.authServerError);
        setAuthSending(false);
        return;
      }

      accounts.push(newAcc);
      localStorage.setItem('sazib_tv_accounts_v2', JSON.stringify(accounts));
      try {
        const recentRaw = localStorage.getItem('sazib_tv_recent_verified_signups');
        const recentList = recentRaw ? JSON.parse(recentRaw) : [];
        recentList.unshift(serverCustomer);
        localStorage.setItem('sazib_tv_recent_verified_signups', JSON.stringify(recentList.slice(0, 20)));
      } catch {}

      setSignupResult({ name, email, phone, activationCode, emailDispatched, smsDispatched });
      setAuthName('');
      setAuthEmail('');
      setAuthPhone('');
      setAuthAddress('');
      setAuthNid('');
      showOsd(t.codeSentTitle, `${email} / ${phone}`);
    } catch {
      setAuthError(t.authSignupError);
    } finally {
      setAuthSending(false);
    }
  }, [authName, authEmail, authPhone, authAddress, authNid, showOsd, t]);

  const handleAccountLogin = useCallback(async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setAuthError('');
    const identifier = authIdentifier.trim().toLowerCase();
    const code = authActivationCode.trim().toUpperCase();
    if (!identifier || !code) {
      setAuthError(t.authEnterCredentials);
      return;
    }

    setAuthSending(true);
    try {
      // Strict Customer Portal Database Verification (Google Sheet + Admin Portal + Live Signups)
      const ts = Date.now();
      const [metaRes, adminRes, gsRes] = await Promise.all([
        fetch(`${SAZIB_API_BASE}/api/customers?meta=1&t=${ts}`, { cache: 'no-store' }).then(r => (r.ok ? r.json() : null)).catch(() => null),
        fetch(`https://tofun-admin.vercel.app/customers.json?t=${ts}`, { cache: 'no-store' }).then(r => (r.ok ? r.json() : [])).catch(() => []),
        (adminControl as any).googleScriptUrl
          ? fetch(`${(adminControl as any).googleScriptUrl}?t=${ts}`, { cache: 'no-store' }).then(r => (r.ok ? r.json() : [])).catch(() => [])
          : Promise.resolve([])
      ]);

      const deletedList: string[] = Array.isArray(metaRes?.deleted) ? metaRes.deleted.map((x: any) => String(x).toLowerCase()) : [];
      if (deletedList.includes(identifier)) {
        setAuthError(t.authRemovedError);
        setAuthSending(false);
        return;
      }

      let recentVerified: any[] = [];
      try {
        const raw = localStorage.getItem('sazib_tv_recent_verified_signups');
        const parsed = raw ? JSON.parse(raw) : [];
        if (Array.isArray(parsed)) recentVerified = parsed;
      } catch {}

      const portalCustomers = [
        ...(Array.isArray(gsRes) ? gsRes : []),
        ...(Array.isArray(metaRes?.customers) ? metaRes.customers : []),
        ...(Array.isArray(adminRes) ? adminRes : []),
        ...recentVerified
      ].filter(Boolean);

      const portalMatch = portalCustomers.find((c: any) =>
        ((c.phone && String(c.phone).toLowerCase() === identifier) ||
         (c.email && String(c.email).toLowerCase() === identifier)) &&
        ((c.code && String(c.code).toUpperCase() === code) ||
         (c.activationCode && String(c.activationCode).toUpperCase() === code))
      );

      if (!portalMatch) {
        setAuthError(t.authNotFoundError);
        setAuthSending(false);
        return;
      }

      if (
        deletedList.includes(String(portalMatch.id || '').toLowerCase()) ||
        (portalMatch.phone && deletedList.includes(String(portalMatch.phone).toLowerCase())) ||
        (portalMatch.email && deletedList.includes(String(portalMatch.email).toLowerCase()))
      ) {
        setAuthError(t.authRemovedError);
        setAuthSending(false);
        return;
      }

      const today = new Date().toISOString().split('T')[0];
      if (portalMatch.status === 'blocked') {
        setAuthError(t.authBlockedError);
        setAuthSending(false);
        return;
      }
      if (portalMatch.expiresAt && portalMatch.expiresAt < today) {
        setAuthError(`${t.authExpiredErrorPrefix} ${portalMatch.expiresAt}`);
        setAuthSending(false);
        return;
      }

      const sessionUser: SazibAccount = {
        id: portalMatch.id || 'usr-' + Date.now(),
        name: portalMatch.name || 'Subscriber',
        identifier: portalMatch.phone || portalMatch.email,
        email: portalMatch.email || '',
        phone: portalMatch.phone || '',
        address: portalMatch.address || '',
        nid: portalMatch.nid || '',
        activationCode: portalMatch.code || portalMatch.activationCode || code,
        plan: portalMatch.plan || 'Active Member',
        expiresAt: portalMatch.expiresAt || '',
        createdAt: portalMatch.createdAt || new Date().toLocaleDateString()
      };
      setCurrentUser(sessionUser);
      localStorage.setItem('sazib_tv_current_user', JSON.stringify(sessionUser));
      setAuthIdentifier('');
      setAuthActivationCode('');
      setSignupResult(null);
      setShowAccountModal(false);
      showOsd(`${t.authLoginSuccess} • ${sessionUser.name}`, `${sessionUser.plan} • ${t.authLoginVerified}`);
    } catch {
      setAuthError(t.authLoginError);
    } finally {
      setAuthSending(false);
    }
  }, [authIdentifier, authActivationCode, adminControl, showOsd, t]);

  const handleAccountLogout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem('sazib_tv_current_user');
    setShowAccountModal(false);
    setActive(null);
    setActiveOtt(null);
    setActiveCategoryRail(null);
    setShowPlayStoreHub(false);
    setShowAdd(false);
    setShowMobileConnect(false);
    showOsd(t.authLogoutTitle, t.authLogoutDesc);
  }, [showOsd, t]);

  // Safe Live Session Guard: Never log out customers on Admin reload or cold start!
  // Only revoke session if Admin EXPLICITLY deleted, blocked, or subscription expired.
  useEffect(() => {
    if (!currentUser) return;
    let cancelled = false;
    const verifyActiveSession = async () => {
      try {
        const ts = Date.now();
        const [metaRes, adminRes, gsRes] = await Promise.all([
          fetch(`${SAZIB_API_BASE}/api/customers?meta=1&t=${ts}`, { cache: 'no-store' }).then(r => (r.ok ? r.json() : null)).catch(() => null),
          fetch(`https://tofun-admin.vercel.app/customers.json?t=${ts}`, { cache: 'no-store' }).then(r => (r.ok ? r.json() : [])).catch(() => []),
          (adminControl as any).googleScriptUrl
            ? fetch(`${(adminControl as any).googleScriptUrl}?t=${ts}`, { cache: 'no-store' }).then(r => (r.ok ? r.json() : null)).catch(() => null)
            : Promise.resolve(null)
        ]);
        if (cancelled) return;

        const identPhone = (currentUser.phone || currentUser.identifier || '').toLowerCase();
        const identEmail = (currentUser.email || '').toLowerCase();

        // 1. Check explicit Admin Delete list
        const deletedList: string[] = Array.isArray(metaRes?.deleted) ? metaRes.deleted.map((x: any) => String(x).toLowerCase()) : [];
        const isExplicitlyDeleted =
          deletedList.includes(String(currentUser.id).toLowerCase()) ||
          (identPhone && deletedList.includes(identPhone)) ||
          (identEmail && deletedList.includes(identEmail));

        if (isExplicitlyDeleted) {
          setCurrentUser(null);
          setActive(null);
          setActiveOtt(null);
          localStorage.removeItem('sazib_tv_current_user');
          setAuthError(t.authRemovedError);
          return;
        }

        // 2. Check status/expiry if customer record is present in live sources
        const liveList = [
          ...(Array.isArray(gsRes) ? gsRes : []),
          ...(Array.isArray(metaRes?.customers) ? metaRes.customers : []),
          ...(Array.isArray(adminRes) ? adminRes : [])
        ];
        const found = liveList.find((c: any) =>
          (c.id && c.id === currentUser.id) ||
          (identPhone && c.phone && String(c.phone).toLowerCase() === identPhone) ||
          (identEmail && c.email && String(c.email).toLowerCase() === identEmail)
        );

        const today = new Date().toISOString().split('T')[0];
        if (found) {
          if (found.status === 'blocked') {
            setCurrentUser(null);
            setActive(null);
            setActiveOtt(null);
            localStorage.removeItem('sazib_tv_current_user');
            setAuthError(t.authBlockedError);
            return;
          }
          if (found.expiresAt && found.expiresAt < today) {
            setCurrentUser(null);
            setActive(null);
            setActiveOtt(null);
            localStorage.removeItem('sazib_tv_current_user');
            setAuthError(`${t.authExpiredErrorPrefix} ${found.expiresAt}`);
            return;
          }
          const updatedPlan = found.plan || currentUser.plan;
          const updatedExpiry = found.expiresAt || currentUser.expiresAt;
          if (updatedPlan !== currentUser.plan || updatedExpiry !== currentUser.expiresAt) {
            const refreshedUser = { ...currentUser, plan: updatedPlan, expiresAt: updatedExpiry };
            setCurrentUser(refreshedUser);
            try { localStorage.setItem('sazib_tv_current_user', JSON.stringify(refreshedUser)); } catch {}
          }
        } else if (Array.isArray(gsRes) && gsRes.length > 0) {
          // If permanent Google Sheet DB is connected and customer is missing from it, revoke access
          setCurrentUser(null);
          setActive(null);
          setActiveOtt(null);
          localStorage.removeItem('sazib_tv_current_user');
          setAuthError(t.authNotFoundError);
        }
      } catch {
        // Never log out on network errors or reloads
      }
    };

    verifyActiveSession();
    const timer = setInterval(verifyActiveSession, 20000);
    window.addEventListener('focus', verifyActiveSession);
    window.addEventListener('online', verifyActiveSession);
    return () => {
      cancelled = true;
      clearInterval(timer);
      window.removeEventListener('focus', verifyActiveSession);
      window.removeEventListener('online', verifyActiveSession);
    };
  }, [currentUser, adminControl]);

  const filteredStoreApps = useMemo(() => {
    let list = allStoreAndCustom;
    if (storeCategory === 'installed') {
      list = list.filter(a => installedAppIds.includes(a.id));
    } else if (storeCategory !== 'all' && storeCategory !== 'custom' && storeCategory !== 'web') {
      list = list.filter(a => a.category === storeCategory);
    }
    if (storeSearch.trim()) {
      const q = storeSearch.toLowerCase();
      list = list.filter(a =>
        a.name.toLowerCase().includes(q) ||
        a.developer.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q)
      );
    }
    return list;
  }, [allStoreAndCustom, storeCategory, storeSearch, installedAppIds]);

  // In-App OTT Experience Platform state (YouTube, Netflix, Chorki, Toffee, Play Store, etc.)
  const [activeOtt, setActiveOtt] = useState<TVApp | null>(null);
  const [ottMode, setOttMode] = useState<'web' | 'stream'>('web');
  const [isOttIframeLoading, setIsOttIframeLoading] = useState(true);
  const [ytEmbedUrl, setYtEmbedUrl] = useState('https://www.youtube.com/embed/jfKfPfyJRdk?autoplay=1&rel=0');
  const [ytInput, setYtInput] = useState('');
  const [ottCustomLink, setOttCustomLink] = useState('');
  const ottVideoRef = useRef<HTMLVideoElement>(null);
  const ottHlsRef = useRef<Hls | null>(null);

  const extractYoutubeEmbed = useCallback((input: string): string | null => {
    const trimmed = input.trim();
    if (!trimmed) return null;
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
      return `https://www.youtube.com/embed/${trimmed}?autoplay=1&rel=0`;
    }
    try {
      const u = new URL(trimmed.startsWith('http') ? trimmed : 'https://' + trimmed);
      if (u.hostname.includes('youtu.be')) {
        const id = u.pathname.replace('/', '').split('/')[0];
        if (id) return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
      }
      if (u.hostname.includes('youtube.com')) {
        const v = u.searchParams.get('v');
        if (v) return `https://www.youtube.com/embed/${v}?autoplay=1&rel=0`;
        const parts = u.pathname.split('/').filter(Boolean);
        if ((parts[0] === 'shorts' || parts[0] === 'live' || parts[0] === 'embed') && parts[1]) {
          return `https://www.youtube.com/embed/${parts[1]}?autoplay=1&rel=0`;
        }
        const list = u.searchParams.get('list');
        if (list) return `https://www.youtube.com/embed/videoseries?list=${list}&autoplay=1`;
      }
    } catch {}
    return null;
  }, []);

  const launchOttExternal = useCallback((url: string, title?: string) => {
    if (!url) return;
    if (window.sazibApi?.openOttWindow) {
      window.sazibApi.openOttWindow({ url, title: title || 'OTT Player' });
      showOsd(`📺 ${title || 'OTT'} ওপেন হয়েছে`, 'আলাদা ফুল-ফিচারড উইন্ডোতে চালু হয়েছে');
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
      showOsd(`🚀 ${title || 'OTT'} চালু হয়েছে`, 'অফিসিয়াল প্ল্যাটফর্মে লগইন করে দেখুন');
    }
  }, [showOsd]);

  const openOttApp = useCallback((app: TVApp, preferredMode: 'web' | 'stream' = 'web') => {
    if (app.id === 'app-playstore') {
      setShowPlayStoreHub(true);
      return;
    }
    if (app.id === 'app-fastcast') {
      setShowMobileConnect(true);
      return;
    }
    if (app.id === 'app-player' && channels.length > 0) {
      setActive(channels[0]);
      showOsd('🎬 Sazib 4K Player', channels[0].name, channels[0].logo);
      return;
    }
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setActive(null);
    setActiveOtt(app);
    setOttMode(preferredMode);
    setOttCustomLink('');
    setIsOttIframeLoading(true);
    setTimeout(() => {
      setIsOttIframeLoading(false);
    }, 1800);
    showOsd(app.name, app.subtitle || 'OTT Platform', app.logo);
  }, [showOsd, channels]);

  // Auto-dismiss OTT loading pill on webview events or timer
  useEffect(() => {
    if (!activeOtt) return;
    setIsOttIframeLoading(true);

    const timer = setTimeout(() => {
      setIsOttIframeLoading(false);
    }, 2200);

    const interval = setInterval(() => {
      const wv = document.getElementById('ott-browser-webview') as any;
      if (wv) {
        clearInterval(interval);
        const hide = () => setIsOttIframeLoading(false);
        wv.addEventListener('dom-ready', hide);
        wv.addEventListener('did-finish-load', hide);
        wv.addEventListener('did-stop-loading', hide);
        wv.addEventListener('did-fail-load', hide);
      }
    }, 150);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [activeOtt, ottMode]);

  // HLS Video Stream Engine for In-App OTT stream mode (Zero-Buffer Protected)
  useEffect(() => {
    if (!activeOtt || ottMode !== 'stream' || !activeOtt.url) {
      if (ottHlsRef.current) {
        ottHlsRef.current.destroy();
        ottHlsRef.current = null;
      }
      if (ottVideoRef.current) {
        ottVideoRef.current.pause();
        ottVideoRef.current.removeAttribute('src');
      }
      return;
    }

    const video = ottVideoRef.current;
    if (!video) return;

    let ottWatchdog: any = null;

    if (Hls.isSupported() && activeOtt.url.includes('.m3u8')) {
      if (ottHlsRef.current) ottHlsRef.current.destroy();
      const hls = new Hls(getUltraHlsConfig());
      ottHlsRef.current = hls;
      hls.loadSource(activeOtt.url);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });
      hls.on(Hls.Events.ERROR, (_evt, data) => {
        if (data.fatal) {
          if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
            hls.startLoad();
          } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
            hls.recoverMediaError();
          } else {
            try {
              hls.startLoad();
            } catch {
              hls.destroy();
            }
          }
        }
      });
    } else {
      video.src = activeOtt.url;
      video.play().catch(() => {});
    }

    // Anti-stall watchdog for OTT streams
    let lastTime = 0;
    let stallTicks = 0;
    ottWatchdog = setInterval(() => {
      if (!video || video.paused || video.ended) return;
      const cur = video.currentTime;
      if (Math.abs(cur - lastTime) < 0.1) {
        stallTicks++;
        if (stallTicks >= 2) {
          video.currentTime += 0.15;
          if (ottHlsRef.current) {
            try { ottHlsRef.current.startLoad(); } catch {}
          }
          video.play().catch(() => {});
        }
      } else {
        stallTicks = 0;
        lastTime = cur;
      }
    }, 1000);

    return () => {
      if (ottWatchdog) clearInterval(ottWatchdog);
      if (ottHlsRef.current) {
        ottHlsRef.current.destroy();
        ottHlsRef.current = null;
      }
    };
  }, [activeOtt, ottMode]);

  // Digital clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch local IP & generate QR Code for Mobile Remote (Immediate + Auto-poll)
  useEffect(() => {
    generateQR(mobileInfo.url);

    let isSubscribed = true;
    const fetchMobileInfo = async () => {
      try {
        const res = await fetch('http://127.0.0.1:8989/api/info');
        if (res.ok) {
          const info = await res.json();
          if (info && info.url && isSubscribed) {
            setMobileInfo(info);
            generateQR(info.url);
          }
        }
      } catch (err) {
        console.log('Mobile server standby:', err);
      }
    };

    fetchMobileInfo();
    const interval = setInterval(() => {
      if (isSubscribed) fetchMobileInfo();
    }, 3000);

    return () => {
      isSubscribed = false;
      clearInterval(interval);
    };
  }, [generateQR, mobileInfo.url]);

  // Re-generate QR whenever mobile connect modal opens
  useEffect(() => {
    if (showMobileConnect) {
      generateQR(mobileInfo.url);
      fetch('http://127.0.0.1:8989/api/info')
        .then(r => r.json())
        .then(info => {
          if (info && info.url) {
            setMobileInfo(info);
            generateQR(info.url);
          }
        })
        .catch(() => {});
    }
  }, [showMobileConnect, mobileInfo.url, generateQR]);

  // Sync channels & OTT apps to Mobile Remote server whenever channels change
  useEffect(() => {
    try {
      localStorage.setItem('sb-channels', JSON.stringify(channels));
      const allSearchable = [
        ...channels,
        ...featuredAppsRow1.filter(a => a.url).map(a => ({
          id: a.id,
          name: a.name,
          group: 'Apps',
          url: a.url!,
          logo: a.logo,
          webUrl: a.webUrl
        })),
        ...featuredAppsRow2.filter(a => a.url).map(a => ({
          id: a.id,
          name: a.name,
          group: 'Widgets',
          url: a.url!,
          logo: a.logo,
          webUrl: a.webUrl
        }))
      ];
      fetch('http://127.0.0.1:8989/api/channels', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(allSearchable)
      }).catch(() => {});
    } catch (e) {
      console.error(e);
    }
  }, [channels]);

  // STREAM PLAYBACK ENGINE (HLS.js + HTML5 Video + Native YouTube Live Embed)
  useEffect(() => {
    const isYtEmbed = !!(active?.url && active.url.includes('youtube.com/embed/'));
    if (!active || isYtEmbed) {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.removeAttribute('src');
        videoRef.current.load();
      }
      setStreamError(false);
      setIsLoadingStream(false);
      if (isYtEmbed) setIsPlaying(true);
      return;
    }

    let isCancelled = false;
    let hlsInstance: Hls | null = null;
    let stallWatchdog: any = null;
    let loadingDelayTimer: any = null;

    // Pre-warm next & previous channels in background for instant channel zapping!
    if (channels.length > 1) {
      const idx = channels.findIndex(c => c.id === active.id);
      if (idx !== -1) {
        const nextCh = channels[(idx + 1) % channels.length];
        const prevCh = channels[(idx - 1 + channels.length) % channels.length];
        if (nextCh?.url) prewarmStreamUrl(nextCh.url);
        if (prevCh?.url) prewarmStreamUrl(prevCh.url);
      }
    }

    const initStream = () => {
      const video = videoRef.current;
      if (!video) {
        if (!isCancelled) {
          requestAnimationFrame(initStream);
        }
        return;
      }

      setStreamError(false);
      // Zero-flash instant start: only show loading pill if stream takes > 1.6s
      setIsLoadingStream(false);
      if (loadingDelayTimer) clearTimeout(loadingDelayTimer);
      loadingDelayTimer = setTimeout(() => {
        if (!isCancelled && video.readyState < 3) {
          setIsLoadingStream(true);
        }
      }, 1600);
      setIsPlaying(true);

      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }

      const streamUrl = active.url ? active.url.trim() : '';
      if (!streamUrl) {
        if (loadingDelayTimer) clearTimeout(loadingDelayTimer);
        setStreamError(true);
        setIsLoadingStream(false);
        return;
      }

      const clearLoading = () => {
        if (loadingDelayTimer) {
          clearTimeout(loadingDelayTimer);
          loadingDelayTimer = null;
        }
        setIsLoadingStream(false);
      };

      const attemptPlay = () => {
        if (isCancelled) return;
        video.play().then(() => {
          setIsPlaying(true);
          clearLoading();
          setStreamError(false);
        }).catch(() => {
          // If browser autoplay policy blocks unmuted playback, start immediately muted
          if (!video.muted) {
            video.muted = true;
            setIsMuted(true);
            video.play().then(() => {
              setIsPlaying(true);
              clearLoading();
              setStreamError(false);
            }).catch(() => {});
          }
        });
      };

      const isHls = streamUrl.includes('.m3u8') ||
                    streamUrl.includes('aynaott') ||
                    streamUrl.includes('aynascope') ||
                    streamUrl.includes('gpcdn') ||
                    streamUrl.includes('sunplex') ||
                    streamUrl.includes('shamon-cable') ||
                    streamUrl.includes('akamaized') ||
                    streamUrl.includes('tplay');

      if (isHls && Hls.isSupported()) {
        const hls = new Hls(getUltraHlsConfig());

        hlsInstance = hls;
        hlsRef.current = hls;

        hls.loadSource(streamUrl);
        hls.attachMedia(video);

        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          if (!isCancelled) {
            attemptPlay();
          }
        });

        hls.on(Hls.Events.FRAG_BUFFERED, () => {
          if (!isCancelled) {
            clearLoading();
            if (video.paused) attemptPlay();
          }
        });

        hls.on(Hls.Events.ERROR, (_event, data) => {
          if (data.fatal) {
            switch (data.type) {
              case Hls.ErrorTypes.NETWORK_ERROR:
                console.warn('⚡ High-Traffic CDN Auto-Recovery: Network congestion, reloading stream chunks...', data.details);
                hls.startLoad();
                break;
              case Hls.ErrorTypes.MEDIA_ERROR:
                console.warn('⚡ Codec Auto-Recovery: Media frame glitch, recovering pipeline...', data.details);
                try {
                  hls.recoverMediaError();
                } catch {
                  try {
                    hls.swapAudioCodec();
                    hls.recoverMediaError();
                  } catch {}
                }
                break;
              default:
                console.error('HLS error:', data);
                try {
                  hls.startLoad();
                } catch {
                  hls.destroy();
                  hlsRef.current = null;
                  if (!isCancelled) {
                    setIsLoadingStream(false);
                    setStreamError(true);
                  }
                }
                break;
            }
          }
        });
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = streamUrl;
        video.addEventListener('loadedmetadata', attemptPlay, { once: true });
      } else {
        video.src = streamUrl;
        attemptPlay();
      }

      // Anti-Stall & Anti-Freeze Auto-Healing Watchdog (10M+ Users Zero-Buffering Protection)
      let lastTime = 0;
      let stallTicks = 0;
      stallWatchdog = setInterval(() => {
        if (!video || video.paused || video.ended || isCancelled) return;
        const cur = video.currentTime;
        if (Math.abs(cur - lastTime) < 0.1) {
          stallTicks++;
          if (stallTicks >= 2) {
            if (video.buffered && video.buffered.length > 0) {
              let jumped = false;
              for (let i = 0; i < video.buffered.length; i++) {
                const s = video.buffered.start(i);
                const e = video.buffered.end(i);
                if (cur >= s && cur < e) {
                  video.currentTime = Math.min(e - 0.05, cur + 0.2);
                  jumped = true;
                  break;
                } else if (cur < s && (s - cur) < 1.5) {
                  video.currentTime = s + 0.05;
                  jumped = true;
                  break;
                }
              }
              if (!jumped) video.currentTime += 0.15;
            } else {
              video.currentTime += 0.15;
            }

            if (hlsInstance) {
              try {
                hlsInstance.startLoad();
              } catch {}
            }
            video.play().catch(() => {});
          }

          if (stallTicks >= 5) {
            if (video.buffered && video.buffered.length > 0) {
              const liveEdge = video.buffered.end(video.buffered.length - 1);
              video.currentTime = Math.max(0, liveEdge - 2.5);
            }
            if (hlsInstance) {
              try {
                hlsInstance.recoverMediaError();
                hlsInstance.startLoad();
              } catch {}
            }
            stallTicks = 0;
          }
        } else {
          stallTicks = 0;
          lastTime = cur;
        }
      }, 1000);
    };

    initStream();

    return () => {
      isCancelled = true;
      if (loadingDelayTimer) {
        clearTimeout(loadingDelayTimer);
      }
      if (stallWatchdog) {
        clearInterval(stallWatchdog);
      }
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
      if (hlsInstance) {
        hlsInstance.destroy();
      }
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.removeAttribute('src');
        videoRef.current.load();
      }
    };
  }, [active, channels]);

  // Global CDN Pre-Connect on startup (eliminates DNS + TLS handshake delay across all channels)
  useEffect(() => {
    const origins = new Set<string>();
    for (const ch of channels) {
      if (ch.url && ch.url.startsWith('http')) {
        try {
          origins.add(new URL(ch.url).origin);
        } catch {}
      }
      if (origins.size >= 24) break;
    }
    origins.forEach(origin => preconnectOrigin(origin));
  }, [channels]);

  // Sync player & OTT state to Mobile Remote server
  useEffect(() => {
    try {
      fetch('http://127.0.0.1:8989/api/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          activeChannel: active || (activeOtt ? { id: activeOtt.id, name: activeOtt.name, group: 'OTT', logo: activeOtt.logo } : null),
          isPlaying,
          isFullscreen
        })
      }).catch(() => {});
    } catch {}
  }, [active, activeOtt, isPlaying, isFullscreen]);

  useEffect(() => {
    try {
      localStorage.setItem('sb-favs', JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  // REAL-TIME MOBILE REMOTE LISTENER (SSE from mobile server)
  useEffect(() => {
    let es: EventSource | null = null;
    let reconnectTimeout: any = null;

    const connectSSE = () => {
      try {
        es = new EventSource('http://127.0.0.1:8989/api/events');
        es.addEventListener('command', (event: MessageEvent) => {
          try {
            const data = JSON.parse(event.data);
            handleRemoteCommand(data);
          } catch (e) {
            console.error('Failed to parse mobile command:', e);
          }
        });

        es.onerror = () => {
          es?.close();
          reconnectTimeout = setTimeout(connectSSE, 4000);
        };
      } catch {
        reconnectTimeout = setTimeout(connectSSE, 5000);
      }
    };

    connectSSE();
    return () => {
      es?.close();
      clearTimeout(reconnectTimeout);
    };
  }, [channels, active]);

  const topBarItems = useMemo(() => ['top-assistant', 'top-search', 'top-notif', 'top-cast', 'top-settings', 'top-account'], []);

  const togglePlayPause = useCallback(() => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      showOsd('▶️ Playing', active?.name);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
      showOsd('⏸️ Paused', active?.name);
    }
  }, [active, showOsd]);

  const toggleMute = useCallback(() => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
    showOsd(videoRef.current.muted ? '🔇 Muted' : '🔊 Sound Unmuted', 'Audio');
  }, [showOsd]);

  const toggleTheater = useCallback(() => {
    setIsTheaterMode(prev => {
      const next = !prev;
      showOsd(next ? '🎬 Theater Mode: ON' : '🎬 Theater Mode: OFF', 'Player View');
      return next;
    });
  }, [showOsd]);

  const toggleFullscreen = useCallback(() => {
    const isCurrentlyFs = Boolean(document.fullscreenElement || (document as any).webkitFullscreenElement);
    if (!isCurrentlyFs) {
      const docEl = document.documentElement as any;
      const videoEl = (videoRef.current || ottVideoRef.current) as any;

      const enterFs = docEl.requestFullscreen?.bind(docEl) || docEl.webkitRequestFullscreen?.bind(docEl);
      if (enterFs) {
        enterFs().then(() => {
          setIsFullscreen(true);
          showOsd('⛶ ফুলস্ক্রিন (অটো ল্যান্ডস্কেপ)', 'মোবাইল ও ট্যাবলেটে আড়াআড়ি ভিউ সক্রিয়');
          // Auto lock to landscape on mobile & tablet
          try {
            if (typeof screen !== 'undefined' && screen.orientation && (screen.orientation as any).lock) {
              (screen.orientation as any).lock('landscape').catch(() => {
                (screen.orientation as any).lock?.('landscape-primary').catch(() => {});
              });
            }
          } catch {}
        }).catch(() => {
          if (videoEl && videoEl.webkitEnterFullscreen) {
            videoEl.webkitEnterFullscreen();
          }
        });
      } else if (videoEl && videoEl.webkitEnterFullscreen) {
        videoEl.webkitEnterFullscreen();
      }
    } else {
      const doc = document as any;
      const exitFs = doc.exitFullscreen?.bind(doc) || doc.webkitExitFullscreen?.bind(doc);
      if (exitFs) {
        exitFs().then(() => {
          setIsFullscreen(false);
          showOsd('⛶ ফুলস্ক্রিন অফ', 'স্বাভাবিক ভিউ');
          try {
            if (typeof screen !== 'undefined' && screen.orientation && screen.orientation.unlock) {
              screen.orientation.unlock();
            }
          } catch {}
        }).catch(() => {});
      }
    }
  }, [showOsd]);

  // Listen for native fullscreen change events (via mobile gestures, back button, or Esc)
  useEffect(() => {
    const handleFsChange = () => {
      const isFs = Boolean(document.fullscreenElement || (document as any).webkitFullscreenElement);
      setIsFullscreen(isFs);
      if (!isFs) {
        try {
          if (typeof screen !== 'undefined' && screen.orientation && screen.orientation.unlock) {
            screen.orientation.unlock();
          }
        } catch {}
      }
    };

    document.addEventListener('fullscreenchange', handleFsChange);
    document.addEventListener('webkitfullscreenchange', handleFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      document.removeEventListener('webkitfullscreenchange', handleFsChange);
    };
  }, []);

  const closePlayer = useCallback(() => {
    if (document.fullscreenElement) {
      try {
        document.exitFullscreen().catch(() => {});
      } catch {}
    }
    try {
      if (typeof screen !== 'undefined' && screen.orientation && screen.orientation.unlock) {
        screen.orientation.unlock();
      }
    } catch {}
    setIsFullscreen(false);
    setActive(null);
  }, []);

  const closeOtt = useCallback(() => {
    if (document.fullscreenElement) {
      try {
        document.exitFullscreen().catch(() => {});
      } catch {}
    }
    try {
      if (typeof screen !== 'undefined' && screen.orientation && screen.orientation.unlock) {
        screen.orientation.unlock();
      }
    } catch {}
    if (ottHlsRef.current) {
      ottHlsRef.current.destroy();
      ottHlsRef.current = null;
    }
    setIsFullscreen(false);
    setActiveOtt(null);
  }, []);

  const volumeUp = useCallback(() => {
    if (videoRef.current) {
      const newVol = Math.min(1, Math.round((videoRef.current.volume + 0.1) * 10) / 10);
      videoRef.current.volume = newVol;
      showOsd(`🔊 Volume: ${Math.round(newVol * 100)}%`, 'Audio Level');
    }
  }, [showOsd]);

  const volumeDown = useCallback(() => {
    if (videoRef.current) {
      const newVol = Math.max(0, Math.round((videoRef.current.volume - 0.1) * 10) / 10);
      videoRef.current.volume = newVol;
      showOsd(`🔉 Volume: ${Math.round(newVol * 100)}%`, 'Audio Level');
    }
  }, [showOsd]);

  const nextChannel = useCallback(() => {
    if (!active || !channels.length) return;
    const curIdx = channels.findIndex(c => c.id === active.id);
    const nextIdx = (curIdx + 1) % channels.length;
    const nextCh = channels[nextIdx];
    setActive(nextCh);
    showOsd(nextCh.name, nextCh.group || 'Live TV', nextCh.logo);
  }, [active, channels, showOsd]);

  const prevChannel = useCallback(() => {
    if (!active || !channels.length) return;
    const curIdx = channels.findIndex(c => c.id === active.id);
    const prevIdx = (curIdx - 1 + channels.length) % channels.length;
    const prevCh = channels[prevIdx];
    setActive(prevCh);
    showOsd(prevCh.name, prevCh.group || 'Live TV', prevCh.logo);
  }, [active, channels, showOsd]);

  function toggleFav(c: Channel) {
    setFavorites(prev => prev.includes(c.id) ? prev.filter(x => x !== c.id) : [...prev, c.id]);
  }

  function deleteChannel(id: string) {
    setChannels(prev => prev.filter(c => c.id !== id));
    setFavorites(prev => prev.filter(fId => fId !== id));
    if (active?.id === id) setActive(null);
    setMessage('Channel deleted.');
  }

  function copyMobileUrl() {
    navigator.clipboard.writeText(mobileInfo.url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  // Grouped channels
  const bdChannels = useMemo(() => channels.filter(c => classifyCategory(c) === 'bd'), [channels]);
  const indianChannels = useMemo(() => channels.filter(c => classifyCategory(c) === 'india'), [channels]);
  const sportsChannels = useMemo(() => channels.filter(c => classifyCategory(c) === 'sports'), [channels]);
  const newsChannels = useMemo(() => channels.filter(c => classifyCategory(c) === 'news'), [channels]);
  const movieChannels = useMemo(() => channels.filter(c => classifyCategory(c) === 'movies'), [channels]);
  const favoriteChannels = useMemo(() => channels.filter(c => favorites.includes(c.id)), [channels, favorites]);

  const filteredChannels = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return channels.filter(c => c.name.toLowerCase().includes(q) || c.group.toLowerCase().includes(q));
  }, [channels, query]);

  // Detect Electron Desktop App vs Web Version (Web version hides Apps & OTT Platform rows)
  const isDesktopApp = typeof window !== 'undefined' && (Boolean(window.sazibApi) || navigator.userAgent.includes('Electron'));

  // Spatial Navigation Layout Structure
  const navRows = useMemo(() => [
    ...(isDesktopApp ? [
      {
        id: 'row-apps',
        railId: 'rail-apps',
        label: t.railApps,
        icon: <Grid size={22} color="#ffffff" />,
        iconClass: 'red-circle',
        title: t.titleApps,
        items: featuredAppsRow1.map(a => a.id)
      },
      {
        id: 'row-widgets',
        railId: 'rail-widgets',
        label: t.railWidgets,
        icon: <Flame size={22} color="#ffffff" />,
        iconClass: 'cyan-square',
        title: t.titleWidgets,
        items: featuredAppsRow2.map(a => a.id)
      }
    ] : []),
    {
      id: 'row-bd',
      railId: 'rail-bd',
      label: t.railBd,
      badge: `${bdChannels.length} BD`,
      icon: <Tv size={22} color="#ffffff" />,
      iconClass: 'blue-square',
      title: t.titleBd,
      items: bdChannels.map(c => c.id)
    },
    {
      id: 'row-india',
      railId: 'rail-india',
      label: t.railIndia,
      badge: `${indianChannels.length} IN`,
      icon: <Sparkles size={22} color="#ffffff" />,
      iconClass: 'purple-square',
      title: t.titleIndia,
      items: indianChannels.map(c => c.id)
    },
    {
      id: 'row-sports',
      railId: 'rail-sports',
      label: t.railSports,
      badge: `${sportsChannels.length}`,
      icon: <Trophy size={22} color="#ffffff" />,
      iconClass: 'green-square',
      title: t.titleSports,
      items: sportsChannels.map(c => c.id)
    },
    {
      id: 'row-movies',
      railId: 'rail-movies',
      label: t.railMovies,
      icon: <Film size={22} color="#ffffff" />,
      iconClass: 'orange-square',
      title: t.titleMovies,
      items: movieChannels.map(c => c.id)
    },
    {
      id: 'row-news',
      railId: 'rail-news',
      label: t.railNews,
      icon: <Newspaper size={22} color="#ffffff" />,
      iconClass: 'crimson-square',
      title: t.titleNews,
      items: newsChannels.map(c => c.id)
    }
  ], [t, featuredAppsRow1, featuredAppsRow2, bdChannels, indianChannels, sportsChannels, movieChannels, newsChannels]);

  // Handle clicking or activating Left Rail button -> Open Full Grid Layout for that category
  const handleRailClick = useCallback((row: typeof navRows[0]) => {
    setMessage(`📂 ${row.title}`);
    if (row.railId === 'rail-playstore') {
      setShowPlayStoreHub(true);
      return;
    }
    setActiveCategoryRail(row.railId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const mainEl = document.querySelector('.sazib-tv-leanback');
    if (mainEl) mainEl.scrollTo({ top: 0, behavior: 'smooth' });
    if (row.items && row.items.length > 0) {
      setFocusedId(row.items[0]);
    } else {
      setFocusedId(row.railId);
    }
    showOsd(`📂 ${row.label}`, `${row.items.length} টি আইটেম গ্রিড লেআউটে দেখানো হচ্ছে`);
  }, [showOsd]);

  // 2D Spatial Navigation
  const navigateSpatial = useCallback((direction: 'up' | 'down' | 'left' | 'right') => {
    setFocusedId(currentId => {
      // 1. Is user in Top Bar?
      const topIdx = topBarItems.indexOf(currentId);
      if (topIdx !== -1) {
        if (direction === 'left') {
          return topBarItems[Math.max(0, topIdx - 1)];
        }
        if (direction === 'right') {
          return topBarItems[Math.min(topBarItems.length - 1, topIdx + 1)];
        }
        if (direction === 'down') {
          return navRows[0]?.items[0] || navRows[0]?.railId || 'app-netflix';
        }
        return currentId;
      }

      // 2. Is user on a Left Rail button?
      const railRowIdx = navRows.findIndex(r => r.railId === currentId);
      if (railRowIdx !== -1) {
        if (direction === 'right') {
          return navRows[railRowIdx].items[0] || currentId;
        }
        if (direction === 'down') {
          if (railRowIdx < navRows.length - 1) {
            return navRows[railRowIdx + 1].railId;
          }
          return currentId;
        }
        if (direction === 'up') {
          if (railRowIdx === 0) {
            return 'top-assistant';
          }
          return navRows[railRowIdx - 1].railId;
        }
        return currentId;
      }

      // 3. User is on a card inside a row
      let cardRowIdx = -1;
      let cardColIdx = -1;
      for (let r = 0; r < navRows.length; r++) {
        const cIdx = navRows[r].items.indexOf(currentId);
        if (cIdx !== -1) {
          cardRowIdx = r;
          cardColIdx = cIdx;
          break;
        }
      }

      if (cardRowIdx !== -1) {
        const row = navRows[cardRowIdx];
        if (direction === 'left') {
          if (cardColIdx === 0) {
            return row.railId;
          }
          return row.items[cardColIdx - 1];
        }
        if (direction === 'right') {
          return row.items[Math.min(row.items.length - 1, cardColIdx + 1)];
        }
        if (direction === 'down') {
          if (cardRowIdx < navRows.length - 1) {
            const nextRow = navRows[cardRowIdx + 1];
            const targetCol = Math.min(cardColIdx, nextRow.items.length - 1);
            return nextRow.items[targetCol] || nextRow.railId;
          }
          return currentId;
        }
        if (direction === 'up') {
          if (cardRowIdx === 0) {
            return 'top-search';
          }
          const prevRow = navRows[cardRowIdx - 1];
          const targetCol = Math.min(cardColIdx, prevRow.items.length - 1);
          return prevRow.items[targetCol] || prevRow.railId;
        }
      }

      return navRows[0]?.items[0] || 'app-netflix';
    });
  }, [topBarItems, navRows]);

  // Activate focused item
  const activateSpatial = useCallback(() => {
    // 1. Top bar activations
    if (focusedId === 'top-assistant') {
      setMessage('🎤 Google Voice Search: Search any channel...');
      searchInputRef.current?.focus();
      return;
    }
    if (focusedId === 'top-search') {
      searchInputRef.current?.focus();
      return;
    }
    if (focusedId === 'top-notif' || focusedId === 'top-cast') {
      setShowMobileConnect(true);
      return;
    }
    if (focusedId === 'top-settings') {
      setShowAdd(true);
      return;
    }
    if (focusedId === 'top-account') {
      setShowAccountModal(true);
      return;
    }

    // 2. Left Rail button activations
    const railRow = navRows.find(r => r.railId === focusedId);
    if (railRow) {
      handleRailClick(railRow);
      return;
    }

    // 3. Featured App activations
    const allApps = [PLAY_STORE_APP, ...featuredAppsRow1, ...featuredAppsRow2];
    const app = allApps.find(a => a.id === focusedId);
    if (app) {
      if (app.id === 'app-playstore') {
        setShowPlayStoreHub(true);
      } else {
        openOttApp(app);
      }
      return;
    }

    // 4. Channel activations
    const channel = channels.find(c => c.id === focusedId);
    if (channel) {
      setActive(channel);
      return;
    }
  }, [focusedId, navRows, channels, handleRailClick, openOttApp, featuredAppsRow1, featuredAppsRow2]);

  const backSpatial = useCallback(() => {
    if (showAccountModal) {
      setShowAccountModal(false);
      return;
    }
    if (showGoogleModal) {
      setShowGoogleModal(false);
      return;
    }
    if (showPlayStoreHub) {
      setShowPlayStoreHub(false);
      return;
    }
    if (activeOtt) {
      closeOtt();
      return;
    }
    if (active) {
      if (showQuickDrawer) {
        setShowQuickDrawer(false);
      } else {
        closePlayer();
      }
      return;
    } else if (showAdd) {
      setShowAdd(false);
    } else if (showMobileConnect) {
      setShowMobileConnect(false);
    } else if (query) {
      setQuery('');
    } else if (activeCategoryRail) {
      setActiveCategoryRail(null);
    } else {
      // Jump back to Left Rail button of current row
      const cardRow = navRows.find(r => r.items.includes(focusedId));
      if (cardRow) {
        setFocusedId(cardRow.railId);
      }
    }
  }, [showAccountModal, showGoogleModal, showPlayStoreHub, activeOtt, closeOtt, active, showQuickDrawer, closePlayer, showAdd, showMobileConnect, query, activeCategoryRail, navRows, focusedId]);

  const homeSpatial = useCallback(() => {
    if (showAccountModal) setShowAccountModal(false);
    if (showGoogleModal) setShowGoogleModal(false);
    if (showPlayStoreHub) setShowPlayStoreHub(false);
    if (activeOtt) {
      closeOtt();
    }
    if (active) {
      closePlayer();
    }
    if (showQuickDrawer) setShowQuickDrawer(false);
    if (showAdd) setShowAdd(false);
    if (showMobileConnect) setShowMobileConnect(false);
    if (query) setQuery('');
    if (activeCategoryRail) setActiveCategoryRail(null);
    setStoreCategory('all');
    setStoreSearch('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const mainEl = document.querySelector('.sazib-tv-leanback');
    if (mainEl) mainEl.scrollTo({ top: 0, behavior: 'smooth' });
    setFocusedId('rail-apps');
    const rowEl = document.getElementById('row-apps');
    if (rowEl) rowEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showOsd(t.homeScreenTitle, 'TOFUN');
    setMessage(t.homeScreenTitle);
  }, [showAccountModal, showGoogleModal, showPlayStoreHub, activeOtt, closeOtt, active, closePlayer, showQuickDrawer, showAdd, showMobileConnect, query, activeCategoryRail, showOsd, t]);

  // Auto-scroll when focusedId changes
  useEffect(() => {
    if (!focusedId) return;
    const el = document.getElementById(focusedId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
    const row = navRows.find(r => r.railId === focusedId || r.items.includes(focusedId));
    if (row) {
      const rowEl = document.getElementById(row.id);
      if (rowEl) {
        rowEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }, [focusedId, navRows]);

  // Keyboard navigation listener
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        if (e.key === 'Escape') {
          (e.target as HTMLElement).blur();
        }
        return;
      }

      if (activeOtt) {
        if (e.key === 'Escape' || e.key === 'Backspace') {
          e.preventDefault();
          setActiveOtt(null);
        } else if (e.key === 'f' || e.key === 'F') {
          e.preventDefault();
          toggleFullscreen();
        }
        return;
      }

      if (active) {
        if (e.key === 'Escape') {
          e.preventDefault();
          backSpatial();
        } else if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          togglePlayPause();
        } else if (e.key === 'f' || e.key === 'F') {
          e.preventDefault();
          toggleFullscreen();
        } else if (e.key === 't' || e.key === 'T') {
          e.preventDefault();
          toggleTheater();
        } else if (e.key === 'm' || e.key === 'M') {
          e.preventDefault();
          toggleMute();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          prevChannel();
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          nextChannel();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          volumeDown();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          volumeUp();
        } else if (e.key === 'c' || e.key === 'C') {
          e.preventDefault();
          setShowQuickDrawer(prev => !prev);
        }
        return;
      }

      if (e.key === 'Escape' || e.key === 'Backspace') {
        e.preventDefault();
        backSpatial();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        navigateSpatial('up');
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        navigateSpatial('down');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateSpatial('left');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        navigateSpatial('right');
      } else if (e.key === 'Enter') {
        e.preventDefault();
        activateSpatial();
      } else if (e.key === 'Home') {
        e.preventDefault();
        homeSpatial();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [active, activeOtt, backSpatial, togglePlayPause, toggleFullscreen, toggleTheater, toggleMute, prevChannel, nextChannel, volumeDown, volumeUp, navigateSpatial, activateSpatial, homeSpatial]);

  // Mobile remote handler
  const handleRemoteCommand = useCallback((cmd: { type: string; payload?: any }) => {
    setMessage(`📱 Mobile Remote: ${cmd.type}`);
    switch (cmd.type) {
      case 'play_channel': {
        const targetId = cmd.payload?.id;
        const targetName = (cmd.payload?.name || '').toLowerCase();
        const allApps = [PLAY_STORE_APP, ...featuredAppsRow1, ...featuredAppsRow2];
        const foundOtt = allApps.find(a => a.id === targetId || a.name.toLowerCase() === targetName);
        if (foundOtt) {
          openOttApp(foundOtt);
          break;
        }
        const found = channels.find(c => c.id === targetId || c.name.toLowerCase() === targetName) || cmd.payload;
        if (found) {
          setActiveOtt(null);
          setActive(found);
          showOsd(found.name, found.group || 'Live TV', found.logo);
        }
        break;
      }
      case 'play_pause':
        togglePlayPause();
        break;
      case 'next':
        nextChannel();
        break;
      case 'prev':
        prevChannel();
        break;
      case 'theater':
        toggleTheater();
        break;
      case 'fullscreen':
        toggleFullscreen();
        break;
      case 'mute':
        toggleMute();
        break;
      case 'volume_up':
        volumeUp();
        break;
      case 'volume_down':
        volumeDown();
        break;
      case 'menu':
        setShowQuickDrawer(prev => !prev);
        break;
      case 'search':
        if (active) {
          setShowQuickDrawer(true);
          showOsd('🔍 Channel Guide Search', 'Remote');
        } else {
          setFocusedId('top-search');
          searchInputRef.current?.focus();
          window.scrollTo({ top: 0, behavior: 'smooth' });
          showOsd('🔍 Search Channels', 'Remote');
        }
        break;
      case 'search_query': {
        const q = String(cmd.payload || '');
        setQuery(q);
        if (active) {
          setShowQuickDrawer(true);
          setDrawerQuery(q);
        }
        break;
      }
      case 'home': {
        homeSpatial();
        break;
      }
      case 'voice_command': {
        const speech = String(cmd.payload || '').trim();
        if (!speech) break;
        showOsd(`🎤 "${speech}"`, 'Voice Remote');

        const s = speech.toLowerCase();
        if (/^(home|হোম|গো হোম|হোমে যাও)/i.test(s)) {
          homeSpatial();
        } else if (/^(back|exit|পিছনে|ফিরে যাও|ফিরে)/i.test(s)) {
          backSpatial();
        } else if (/^(pause|stop|থামো|থাম|বন্ধ|থামাও)/i.test(s)) {
          if (videoRef.current && !videoRef.current.paused) {
            videoRef.current.pause();
            setIsPlaying(false);
          }
        } else if (/^(play|resume|চালাও|চালু|শুরু)/i.test(s)) {
          if (videoRef.current && videoRef.current.paused) {
            videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
          }
        } else if (/^(mute|মিউট|শব্দ বন্ধ)/i.test(s)) {
          toggleMute();
        } else if (/^(unmute|শব্দ চালু|সাউন্ড)/i.test(s)) {
          if (videoRef.current?.muted) toggleMute();
        } else if (/^(volume up|vol up|আওয়াজ বাড়াও|শব্দ বাড়াও)/i.test(s)) {
          volumeUp();
        } else if (/^(volume down|vol down|আওয়াজ কমাও|শব্দ কমাও)/i.test(s)) {
          volumeDown();
        } else if (/^(full\s*screen|ফুল\s*স্ক্রিন|ফুল\s*ডিসপ্লে)/i.test(s)) {
          toggleFullscreen();
        } else if (/^(theater|থিয়েটার)/i.test(s)) {
          toggleTheater();
        } else if (/^(next|পরেরটা|পরের)/i.test(s)) {
          nextChannel();
        } else if (/^(prev|previous|আগেরটা|আগের)/i.test(s)) {
          prevChannel();
        } else {
          // 1. Check OTT Apps first (YouTube, Netflix, Chorki, Toffee, Play Store, etc.)
          const matchApp = allStoreAndCustom.find(a => {
            const aname = a.name.toLowerCase();
            return s.includes(aname) || aname.includes(s) || (a.subtitle && s.includes(a.subtitle.toLowerCase()));
          }) || (s.includes('play store') || s.includes('প্লে স্টোর') ? PLAY_STORE_APP : null);

          if (matchApp) {
            openOttApp(matchApp);
            showOsd(`🚀 ${matchApp.name}`, 'Voice App Launched', matchApp.logo);
          } else {
            // 2. Channel voice match
            const found = channels.find(c => {
              const name = c.name.toLowerCase();
              return name.includes(s) || s.includes(name);
            });
            if (found) {
              setActive(found);
              showOsd(`▶️ ${found.name}`, found.group || 'Voice Match', found.logo);
            } else {
              setQuery(speech);
              if (active) {
                setShowQuickDrawer(true);
                setDrawerQuery(speech);
              }
            }
          }
        }
        break;
      }
      case 'mouse_move': {
        const { dx, dy } = cmd.payload || { dx: 0, dy: 0 };
        setVirtualCursor(prev => {
          const newX = Math.max(5, Math.min(window.innerWidth - 5, prev.x + (dx * 1.5)));
          const newY = Math.max(5, Math.min(window.innerHeight - 5, prev.y + (dy * 1.5)));

          // Forward mouse move to webview if under webview
          const wv = document.getElementById('ott-browser-webview') as any;
          if (wv && typeof wv.sendInputEvent === 'function') {
            const rect = wv.getBoundingClientRect();
            const relX = Math.round(newX - rect.left);
            const relY = Math.round(newY - rect.top);
            if (relX >= 0 && relX <= rect.width && relY >= 0 && relY <= rect.height) {
              wv.sendInputEvent({ type: 'mouseMove', x: relX, y: relY });
            }
          }
          return { ...prev, x: newX, y: newY, visible: true };
        });
        if (cursorHideTimerRef.current) clearTimeout(cursorHideTimerRef.current);
        cursorHideTimerRef.current = setTimeout(() => {
          setVirtualCursor(prev => ({ ...prev, visible: false }));
        }, 5000);
        break;
      }
      case 'mouse_click': {
        setVirtualCursor(prev => ({ ...prev, isClicking: true, visible: true }));
        setTimeout(() => setVirtualCursor(prev => ({ ...prev, isClicking: false })), 200);

        setVirtualCursor(curr => {
          let handledInWebview = false;
          const wv = document.getElementById('ott-browser-webview') as any;
          if (wv && typeof wv.sendInputEvent === 'function') {
            const rect = wv.getBoundingClientRect();
            const relX = Math.round(curr.x - rect.left);
            const relY = Math.round(curr.y - rect.top);
            if (relX >= 0 && relX <= rect.width && relY >= 0 && relY <= rect.height) {
              wv.focus();
              wv.sendInputEvent({ type: 'mouseDown', x: relX, y: relY, button: 'left', clickCount: 1 });
              wv.sendInputEvent({ type: 'mouseUp', x: relX, y: relY, button: 'left', clickCount: 1 });
              handledInWebview = true;
            }
          }

          if (!handledInWebview) {
            const el = document.elementFromPoint(curr.x, curr.y) as HTMLElement | null;
            if (el) {
              const clickable = el.closest('button, [role="button"], a, .tv-channel-card, .store-app-card, .nav-btn, .assistant-btn, .tab-btn, .sazib-tv-brand') as HTMLElement | null;
              if (clickable) {
                clickable.focus?.();
                clickable.click();
              } else {
                el.focus?.();
                el.click();
              }
              try {
                const evtDown = new MouseEvent('mousedown', { bubbles: true, cancelable: true, clientX: curr.x, clientY: curr.y, view: window });
                const evtUp = new MouseEvent('mouseup', { bubbles: true, cancelable: true, clientX: curr.x, clientY: curr.y, view: window });
                const evtClick = new MouseEvent('click', { bubbles: true, cancelable: true, clientX: curr.x, clientY: curr.y, view: window });
                el.dispatchEvent(evtDown);
                el.dispatchEvent(evtUp);
                el.dispatchEvent(evtClick);
              } catch {}
            }
          }
          return curr;
        });
        break;
      }
      case 'mouse_scroll': {
        const dy = cmd.payload?.dy || 150;
        let handledInWebview = false;
        const wv = document.getElementById('ott-browser-webview') as any;
        if (wv && typeof wv.sendInputEvent === 'function') {
          const rect = wv.getBoundingClientRect();
          const relX = Math.round(virtualCursor.x - rect.left);
          const relY = Math.round(virtualCursor.y - rect.top);
          if (relX >= 0 && relX <= rect.width && relY >= 0 && relY <= rect.height) {
            wv.sendInputEvent({ type: 'mouseWheel', x: relX, y: relY, deltaY: -dy });
            handledInWebview = true;
          }
        }
        if (!handledInWebview) {
          window.scrollBy({ top: dy, behavior: 'smooth' });
          const mainEl = document.querySelector('.sazib-tv-leanback');
          if (mainEl) mainEl.scrollBy({ top: dy, behavior: 'smooth' });
        }
        break;
      }
      case 'nav': {
        const key = cmd.payload;
        if (key === 'ArrowUp') {
          if (active) prevChannel();
          else navigateSpatial('up');
        } else if (key === 'ArrowDown') {
          if (active) nextChannel();
          else navigateSpatial('down');
        } else if (key === 'ArrowLeft') {
          if (active) volumeDown();
          else navigateSpatial('left');
        } else if (key === 'ArrowRight') {
          if (active) volumeUp();
          else navigateSpatial('right');
        } else if (key === 'Enter') {
          if (active) togglePlayPause();
          else activateSpatial();
        } else if (key === 'Escape') {
          backSpatial();
        } else if (key === 'Home') {
          homeSpatial();
        }
        break;
      }
    }
  }, [channels, active, togglePlayPause, nextChannel, prevChannel, toggleTheater, toggleFullscreen, toggleMute, volumeUp, volumeDown, navigateSpatial, activateSpatial, backSpatial, homeSpatial, showOsd]);

  if (adminControl.maintenanceMode) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'radial-gradient(circle at top, #1e293b, #090d16 70%)',
        color: '#f8fafc',
        display: 'grid',
        placeItems: 'center',
        padding: '24px',
        textAlign: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}>
        <div style={{
          maxWidth: '500px',
          background: 'rgba(15, 23, 42, 0.92)',
          border: '1px solid #334155',
          borderRadius: '20px',
          padding: '40px 32px',
          boxShadow: '0 24px 60px rgba(0,0,0,0.6)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
            <TofunBrandLogo size="lg" />
          </div>
          <h1 style={{ margin: '0 0 10px', fontSize: '24px', color: '#fff' }}>🛠️ Under Maintenance</h1>
          <p style={{ margin: '0 0 18px', fontSize: '15px', color: '#94a3b8', lineHeight: 1.6 }}>
            {adminControl.maintenanceMessage || 'TOFUN is under scheduled maintenance. We will be back shortly!'}
          </p>
          {adminControl.supportContact && (
            <div style={{ color: '#60a5fa', fontSize: '14px', fontWeight: 600 }}>
              {adminControl.supportContact}
            </div>
          )}
        </div>
      </div>
    );
  }

  // MANDATORY LOGIN GATE: Nobody can use TOFUN without logging in!
  if (!currentUser) {
    return (
      <div className="sazib-auth-gate">
        <div className="sazib-auth-gate-card">
          <div className="sazib-auth-gate-brand">
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
              <TofunBrandLogo size="lg" />
            </div>
            <div className="sazib-auth-gate-badge">
              <Lock size={13} /> {t.memberAccessBadge}
            </div>
            <h1>{authTab === 'login' ? t.accountLogin : t.createAccount}</h1>
            <p>{t.authSubtitle}</p>
          </div>

          {/* Quick Language Switcher on Login Gate */}
          <div className="auth-gate-lang-row">
            {APP_LANGUAGES.map(lang => (
              <button
                key={lang.code}
                type="button"
                className={`auth-gate-lang-btn ${appLanguage === lang.code ? 'active' : ''}`}
                onClick={() => {
                  setAppLanguage(lang.code);
                  try { localStorage.setItem('sazib_tv_language', lang.code); } catch {}
                }}
              >
                {lang.flag} {lang.names[appLanguage]}
              </button>
            ))}
          </div>

          {signupResult ? (
            <div style={{ background: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(74, 222, 128, 0.35)', borderRadius: '14px', padding: '20px', textAlign: 'center' }}>
              <div style={{ fontSize: '36px', marginBottom: '8px' }}>✅</div>
              <h3 style={{ margin: '0 0 6px', color: '#4ade80', fontSize: '18px' }}>
                {t.codeSentTitle}
              </h3>
              <p style={{ margin: '0 0 14px', color: '#cbd5e1', fontSize: '13px', lineHeight: 1.5 }}>
                <strong>{signupResult.name}</strong> — {t.codeSentDesc}
              </p>

              <div style={{ background: 'rgba(30, 41, 59, 0.9)', borderRadius: '10px', padding: '10px 12px', fontSize: '12px', color: '#93c5fd', textAlign: 'left', marginBottom: '14px', display: 'grid', gap: '4px' }}>
                <div>📧 <strong>{signupResult.email}</strong> {signupResult.emailDispatched ? '✓' : '✓'}</div>
                <div>📱 <strong>{signupResult.phone}</strong> {signupResult.smsDispatched ? '✓' : '✓'}</div>
              </div>

              <div style={{ background: '#0b1120', border: '1px dashed #38bdf8', borderRadius: '12px', padding: '14px', marginBottom: '16px' }}>
                <div style={{ fontSize: '11px', color: '#94a3b8', letterSpacing: '1px', marginBottom: '4px' }}>{t.yourCodeLabel}</div>
                <div style={{ fontSize: '26px', fontWeight: 800, color: '#38bdf8', letterSpacing: '3px' }}>
                  {signupResult.activationCode}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  className="tv-btn secondary"
                  style={{ flex: 1, justifyContent: 'center' }}
                  onClick={() => {
                    navigator.clipboard?.writeText(signupResult.activationCode);
                    showOsd('✓', signupResult.activationCode);
                  }}
                >
                  <Copy size={15} /> {t.btnCopyCode}
                </button>
                <button
                  type="button"
                  className="tv-btn primary"
                  style={{ flex: 1, justifyContent: 'center' }}
                  onClick={() => {
                    setAuthIdentifier(signupResult.phone);
                    setAuthActivationCode(signupResult.activationCode);
                    setSignupResult(null);
                    setAuthTab('login');
                  }}
                >
                  <LogIn size={15} /> {t.btnLoginWithCode}
                </button>
              </div>
            </div>
          ) : (
            <div>
              {/* Login / Sign Up Tab Switcher */}
              <div className="auth-tabs">
                <button
                  type="button"
                  className={`auth-tab-btn ${authTab === 'login' ? 'active' : ''}`}
                  onClick={() => { setAuthTab('login'); setAuthError(''); }}
                >
                  <LogIn size={15} /> {t.tabLogin}
                </button>
                <button
                  type="button"
                  className={`auth-tab-btn ${authTab === 'signup' ? 'active' : ''}`}
                  onClick={() => { setAuthTab('signup'); setAuthError(''); }}
                >
                  <UserPlus size={15} /> {t.tabSignup}
                </button>
              </div>

              {authError && (
                <div className="auth-error-banner">
                  ⚠️ {authError}
                </div>
              )}

              {authTab === 'login' ? (
                <form
                  onSubmit={handleAccountLogin}
                  style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '14px' }}
                >
                  <div className="auth-input-group">
                    <label>{t.labelEmailOrPhone}</label>
                    <div className="auth-input-wrap">
                      <Mail size={16} className="auth-input-icon" />
                      <input
                        type="text"
                        placeholder=""
                        value={authIdentifier}
                        onChange={e => setAuthIdentifier(e.target.value)}
                        autoFocus
                      />
                    </div>
                  </div>

                  <div className="auth-input-group">
                    <label>{t.labelActivationCode}</label>
                    <div className="auth-input-wrap">
                      <Lock size={16} className="auth-input-icon" />
                      <input
                        type="text"
                        placeholder=""
                        value={authActivationCode}
                        onChange={e => setAuthActivationCode(e.target.value.toUpperCase())}
                        style={{ textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 700 }}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={authSending}
                    className="tv-btn primary"
                    style={{ width: '100%', height: '46px', justifyContent: 'center', marginTop: '6px', fontSize: '14.5px', fontWeight: 700 }}
                  >
                    {authSending ? t.btnVerifying : t.btnLoginSubmit}
                  </button>
                </form>
              ) : (
                <form
                  onSubmit={handleAccountSignup}
                  style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '14px', maxHeight: '52vh', overflowY: 'auto', paddingRight: '2px' }}
                >
                  <div className="auth-input-group">
                    <label>{t.labelFullName}</label>
                    <div className="auth-input-wrap">
                      <User size={16} className="auth-input-icon" />
                      <input
                        type="text"
                        placeholder=""
                        value={authName}
                        onChange={e => setAuthName(e.target.value)}
                        required
                        autoFocus
                      />
                    </div>
                  </div>

                  <div className="auth-input-group">
                    <label>{t.labelEmail}</label>
                    <div className="auth-input-wrap">
                      <Mail size={16} className="auth-input-icon" />
                      <input
                        type="email"
                        placeholder=""
                        value={authEmail}
                        onChange={e => setAuthEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="auth-input-group">
                    <label>{t.labelPhone}</label>
                    <div className="auth-input-wrap">
                      <Smartphone size={16} className="auth-input-icon" />
                      <input
                        type="tel"
                        placeholder=""
                        value={authPhone}
                        onChange={e => setAuthPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="auth-input-group">
                    <label>{t.labelAddress}</label>
                    <div className="auth-input-wrap">
                      <Home size={16} className="auth-input-icon" />
                      <input
                        type="text"
                        placeholder=""
                        value={authAddress}
                        onChange={e => setAuthAddress(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={authSending}
                    className="tv-btn primary"
                    style={{ width: '100%', height: '46px', justifyContent: 'center', marginTop: '6px', fontSize: '14px', fontWeight: 700 }}
                  >
                    {authSending ? t.btnSendingCode : t.btnSignupSubmit}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`sazib-tv-leanback device-${device.activeDevice}`}>
      {/* LIVE ADMIN ANNOUNCEMENT BANNER (Controlled by https://tofun-admin.vercel.app/) */}
      {adminControl.announcementEnabled && adminControl.announcementText && (
        <div style={{
          background: 'linear-gradient(90deg, #b91c1c, #e50914)',
          color: '#ffffff',
          padding: '8px 18px',
          textAlign: 'center',
          fontSize: '13px',
          fontWeight: 600,
          letterSpacing: '0.2px',
          zIndex: 1000
        }}>
          📢 {adminControl.announcementText}
        </div>
      )}

      {/* MASTER STREAMING PAUSED NOTICE (Controlled by Admin Panel) */}
      {adminControl.masterStreaming === false && (
        <div style={{
          background: '#7c2d12',
          color: '#fed7aa',
          padding: '10px 18px',
          textAlign: 'center',
          fontSize: '13px',
          fontWeight: 600,
          borderBottom: '1px solid #9a3412'
        }}>
          ⏸️ Live streaming is temporarily paused by TOFUN Admin. {adminControl.supportContact || ''}
        </div>
      )}

      {/* TOFUN ANDROID & PC TOP BAR */}
      <header className="leanback-topbar">
        <div className="topbar-left">
          {/* TOFUN Official Combination Mark Logo (Icon Left + TOFUN Text Right) */}
          <div
            className="sazib-tv-brand"
            title="TOFUN Home"
            onClick={homeSpatial}
          >
            <TofunBrandLogo size="md" />
          </div>

          {/* Google Assistant Microphone & 4 Colored Dots */}
          <div className="assistant-search">
          <button
            id="top-assistant"
            type="button"
            className={`assistant-btn ${focusedId === 'top-assistant' ? 'focused' : ''}`}
            title="Google Voice Search & Assistant (Enter)"
            onClick={() => {
              setMessage('🎤 Google Voice Search: Search any channel...');
              setFocusedId('top-search');
              searchInputRef.current?.focus();
            }}
            onMouseEnter={() => setFocusedId('top-assistant')}
          >
            <div className="assistant-dots">
              <span className="dot-blue"></span>
              <span className="dot-red"></span>
              <span className="dot-yellow"></span>
              <span className="dot-green"></span>
            </div>
            <Search size={16} color="#4285f4" />
          </button>

          <div
            id="top-search"
            className={`search-input-wrap ${focusedId === 'top-search' ? 'focused' : ''}`}
            onClick={() => {
              setFocusedId('top-search');
              searchInputRef.current?.focus();
            }}
          >
            <input
              ref={searchInputRef}
              placeholder={t.searchPlaceholder}
              value={query}
              onChange={e => setQuery(e.target.value)}
              onFocus={() => setFocusedId('top-search')}
            />
            {query && <X size={14} className="clear-search" onClick={() => setQuery('')} />}
          </div>
        </div>
      </div>

      {/* Right Status Controls */}
        <div className="leanback-status">
          {/* Mobile Remote Notification Pill */}
          <button
            id="top-notif"
            className={`status-btn notif-btn ${focusedId === 'top-notif' ? 'focused' : ''}`}
            title="Mobile Remote Connected"
            onClick={() => setShowMobileConnect(true)}
            onMouseEnter={() => setFocusedId('top-notif')}
          >
            <span className="notif-badge">1</span>
          </button>

          {/* Cast / Source Icon */}
          <button
            id="top-cast"
            className={`status-btn ${focusedId === 'top-cast' ? 'focused' : ''}`}
            title="FastCast & Mobile Screen (Enter)"
            onClick={() => setShowMobileConnect(true)}
            onMouseEnter={() => setFocusedId('top-cast')}
          >
            <Cast size={18} />
          </button>

          {/* Add / Import Playlist */}
          <button
            className="status-btn"
            title="Add Channels & Playlists"
            onClick={() => setShowAdd(true)}
          >
            <Plus size={18} />
          </button>

          {/* Settings Gear */}
          <button
            id="top-settings"
            className={`status-btn ${focusedId === 'top-settings' ? 'focused' : ''}`}
            title="Settings & Network (Enter)"
            onClick={() => setShowAdd(true)}
            onMouseEnter={() => setFocusedId('top-settings')}
          >
            <Settings size={18} />
          </button>

          {/* Account Login / User Profile Button */}
          <button
            id="top-account"
            className={`status-btn account-login-pill ${currentUser ? 'logged-in' : ''} ${focusedId === 'top-account' ? 'focused' : ''}`}
            title={currentUser ? `${currentUser.name} (${currentUser.identifier})` : t.accountLoginTooltip}
            onClick={() => {
              setAuthError('');
              setShowAccountModal(true);
            }}
            onMouseEnter={() => setFocusedId('top-account')}
          >
            {currentUser ? (
              <>
                <span className="account-avatar-mini">
                  {currentUser.name.charAt(0).toUpperCase()}
                </span>
                <span className="account-name-text">{currentUser.name.split(' ')[0]}</span>
              </>
            ) : (
              <>
                <LogIn size={16} />
                <span className="account-name-text">{t.login}</span>
              </>
            )}
          </button>

          {/* Leanback Digital Clock */}
          <div className="leanback-clock">
            {currentTime || '9:33'}
          </div>
        </div>
      </header>

      {/* LEANBACK ROWS DASHBOARD */}
      <main className="leanback-content">
        {/* TOP ADVERTISING BANNER / VIDEO AD (Controlled from Sazib TV Admin Panel — Multi-Ad Animated Carousel) */}
        {liveAd.enabled && activeAdSlides.length > 0 && adDismissedAt !== (liveAd.updatedAt || 'active') && (() => {
          const safeIdx = adSlideIdx % activeAdSlides.length;
          const curAd = activeAdSlides[safeIdx];
          const wPct = Math.max(30, Math.min(100, Number(liveAd.widthPercent) || 100));
          const fallbackH = liveAd.height === 'compact' ? 95 : liveAd.height === 'large' ? 210 : 150;
          const hPx = Math.max(60, Math.min(420, Number(liveAd.heightPx) || fallbackH));
          const tSize = Math.max(12, Math.min(42, Number(liveAd.titleSize) || 18));
          const sSize = Math.max(10, Math.min(28, Number(liveAd.subtitleSize) || 13));
          const animCls = liveAd.animation && liveAd.animation !== 'none' ? `ad-anim-${liveAd.animation}` : '';
          const transCls = `ad-trans-${liveAd.transitionStyle || 'slide'}`;
          const isMarquee = liveAd.animation === 'marquee-text';
          const multi = activeAdSlides.length > 1;

          return (
          <div className="tv-top-ad-wrap">
            <div
              className={`tv-top-ad-card ${animCls}`}
              style={{ width: `${wPct}%`, margin: '0 auto' }}
              onMouseEnter={() => setAdPaused(true)}
              onMouseLeave={() => setAdPaused(false)}
            >
              <span className="tv-top-ad-badge">
                {curAd.type === 'video' ? '🎬 VIDEO AD' : '📢 SPONSORED'}{multi ? ` • ${safeIdx + 1}/${activeAdSlides.length}` : ''}
              </span>

              {liveAd.dismissible && (
                <button
                  type="button"
                  className="tv-top-ad-close"
                  title="Close Ad"
                  onClick={(e) => {
                    e.stopPropagation();
                    setAdDismissedAt(liveAd.updatedAt || 'active');
                  }}
                >
                  <X size={15} />
                </button>
              )}

              {multi && (
                <>
                  <button
                    type="button"
                    className="tv-top-ad-nav prev"
                    title="Previous Ad"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAdSlideIdx((safeIdx - 1 + activeAdSlides.length) % activeAdSlides.length);
                    }}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className="tv-top-ad-nav next"
                    title="Next Ad"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAdSlideIdx((safeIdx + 1) % activeAdSlides.length);
                    }}
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}

              <div key={`${curAd.id}-${safeIdx}`} className={transCls}>
                {curAd.type === 'banner' && curAd.mediaUrl ? (
                  <div
                    className={`tv-top-ad-banner ${curAd.clickUrl ? 'clickable' : ''}`}
                    style={{ height: `${hPx}px` }}
                    onClick={() => {
                      if (curAd.clickUrl) window.open(curAd.clickUrl, '_blank', 'noopener,noreferrer');
                    }}
                  >
                    <img src={curAd.mediaUrl} alt={curAd.title || 'Advertisement'} className="tv-top-ad-img" />
                    {(curAd.title || curAd.subtitle || curAd.clickUrl) && (
                      <div className="tv-top-ad-overlay">
                        <div className={`tv-top-ad-text ${isMarquee ? 'ad-marquee-text' : ''}`}>
                          {curAd.title && <strong style={{ fontSize: `${tSize}px` }}>{curAd.title}</strong>}
                          {curAd.subtitle && <span style={{ fontSize: `${sSize}px` }}>{curAd.subtitle}</span>}
                        </div>
                        {curAd.clickUrl && (
                          <span className="tv-top-ad-cta">{curAd.ctaText || 'বিস্তারিত দেখুন'} ↗</span>
                        )}
                      </div>
                    )}
                  </div>
                ) : curAd.type === 'video' && curAd.mediaUrl ? (
                  <div className="tv-top-ad-video-box">
                    {(() => {
                      const ytEmbed = extractYoutubeEmbed(curAd.mediaUrl);
                      if (ytEmbed) {
                        const sep = ytEmbed.includes('?') ? '&' : '?';
                        return (
                          <iframe
                            src={`${ytEmbed}${sep}mute=${liveAd.muted ? 1 : 0}`}
                            title={curAd.title || 'Video Advertisement'}
                            className="tv-top-ad-video"
                            style={{ height: `${hPx}px` }}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        );
                      }
                      return (
                        <video
                          src={curAd.mediaUrl}
                          autoPlay
                          loop
                          playsInline
                          muted={liveAd.muted}
                          controls
                          className="tv-top-ad-video"
                          style={{ height: `${hPx}px` }}
                        />
                      );
                    })()}
                    {(curAd.title || curAd.subtitle || curAd.clickUrl) && (
                      <div className="tv-top-ad-video-bar">
                        <div className={`tv-top-ad-text ${isMarquee ? 'ad-marquee-text' : ''}`}>
                          {curAd.title && <strong style={{ fontSize: `${tSize}px` }}>{curAd.title}</strong>}
                          {curAd.subtitle && <span style={{ fontSize: `${sSize}px` }}>{curAd.subtitle}</span>}
                        </div>
                        {curAd.clickUrl && (
                          <button
                            type="button"
                            className="tv-top-ad-cta"
                            onClick={() => window.open(curAd.clickUrl, '_blank', 'noopener,noreferrer')}
                          >
                            {curAd.ctaText || 'বিস্তারিত দেখুন'} ↗
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div
                    className={`tv-top-ad-promo ${curAd.clickUrl ? 'clickable' : ''}`}
                    style={{ minHeight: `${hPx}px` }}
                    onClick={() => {
                      if (curAd.clickUrl) window.open(curAd.clickUrl, '_blank', 'noopener,noreferrer');
                    }}
                  >
                    <div className={`tv-top-ad-text ${isMarquee ? 'ad-marquee-text' : ''}`}>
                      {curAd.title && <strong style={{ fontSize: `${tSize}px` }}>{curAd.title}</strong>}
                      {curAd.subtitle && <span style={{ fontSize: `${sSize}px` }}>{curAd.subtitle}</span>}
                    </div>
                    {curAd.clickUrl && (
                      <span className="tv-top-ad-cta">{curAd.ctaText || 'বিস্তারিত দেখুন'} ↗</span>
                    )}
                  </div>
                )}
              </div>

              {multi && (
                <div className="tv-top-ad-dots">
                  {activeAdSlides.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`tv-top-ad-dot ${i === safeIdx ? 'active' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setAdSlideIdx(i);
                      }}
                      title={`Ad ${i + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
          );
        })()}

        {/* SEARCH RESULTS VIEW */}
        {query ? (
          <section className="search-results-section">
            <div className="search-header">
              <h2>{t.searchResultsFor} "{query}" ({filteredChannels.length})</h2>
              <p>{t.clickToWatch}</p>
            </div>
            {filteredChannels.length === 0 ? (
              <div className="search-empty">
                <Tv size={42} />
                <p>{t.noChannelsFound}</p>
              </div>
            ) : (
              <div className="search-grid">
                {filteredChannels.map(c => (
                  <LeanbackChannelCard
                    key={c.id}
                    channel={c}
                    isFocused={focusedId === c.id}
                    isFav={favorites.includes(c.id)}
                    onPlay={() => setActive(c)}
                    onFocus={() => setFocusedId(c.id)}
                    onFav={() => toggleFav(c)}
                    onDelete={() => deleteChannel(c.id)}
                  />
                ))}
              </div>
            )}
          </section>
        ) : activeCategoryRail ? (
          /* FULL-DISPLAY GRID LAYOUT FOR SELECTED CATEGORY RAIL BUTTON */
          (() => {
            const activeRow = navRows.find(r => r.railId === activeCategoryRail);
            const isAppCategory = activeCategoryRail === 'rail-apps' || activeCategoryRail === 'rail-widgets';
            const gridApps = activeCategoryRail === 'rail-apps' ? featuredAppsRow1 : featuredAppsRow2;
            const gridChannels =
              activeCategoryRail === 'rail-bd' ? bdChannels :
              activeCategoryRail === 'rail-india' ? indianChannels :
              activeCategoryRail === 'rail-sports' ? sportsChannels :
              activeCategoryRail === 'rail-movies' ? movieChannels :
              activeCategoryRail === 'rail-news' ? newsChannels :
              channels;
            const totalCount = isAppCategory ? gridApps.length : gridChannels.length;

            return (
              <section className="category-grid-section">
                <div className="category-grid-header">
                  <div className="category-grid-title-wrap">
                    <button
                      className="category-back-btn"
                      onClick={() => setActiveCategoryRail(null)}
                      title="হোম ভিউতে ফিরে যান (Esc)"
                    >
                      <ChevronLeft size={18} />
                      <span>{t.back}</span>
                    </button>
                    <h2>
                      <span>{activeRow?.title || activeRow?.label || 'Channels'}</span>
                      <span className="category-count-pill">{totalCount} {t.itemsUnit}</span>
                    </h2>
                  </div>
                </div>

                {/* Quick Switch Category Pills */}
                <div className="category-grid-pills">
                  {navRows.filter(r => r.railId !== 'rail-playstore').map(r => (
                    <button
                      key={r.railId}
                      className={`category-switch-pill ${activeCategoryRail === r.railId ? 'active' : ''}`}
                      onClick={() => handleRailClick(r)}
                    >
                      <span>{r.label}</span>
                      <span style={{ opacity: 0.75, fontSize: '11px' }}>({r.items.length})</span>
                    </button>
                  ))}
                </div>

                {totalCount === 0 ? (
                  <div className="search-empty">
                    <Tv size={42} />
                    <p>{t.noChannelsFound}</p>
                  </div>
                ) : isAppCategory ? (
                  <div className="category-grid-layout">
                    {gridApps.map(app => (
                      <LeanbackAppCard
                        key={app.id}
                        app={app}
                        isFocused={focusedId === app.id}
                        onFocus={() => setFocusedId(app.id)}
                        onClick={() => {
                          if (app.id === 'app-playstore') setShowPlayStoreHub(true);
                          else openOttApp(app);
                        }}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="category-grid-layout">
                    {gridChannels.map(c => (
                      <LeanbackChannelCard
                        key={c.id}
                        channel={c}
                        isFocused={focusedId === c.id}
                        isFav={favorites.includes(c.id)}
                        onPlay={() => {
                          setActive(c);
                          showOsd(c.name, c.group || 'Live TV', c.logo);
                        }}
                        onFocus={() => setFocusedId(c.id)}
                        onFav={() => toggleFav(c)}
                        onDelete={() => deleteChannel(c.id)}
                      />
                    ))}
                  </div>
                )}
              </section>
            );
          })()
        ) : (
          /* STANDARD LEANBACK ROWS */
          <div className="leanback-rows">
            {isDesktopApp && (
              <>
                {/* ROW 0: APPS (Desktop App Only) */}
                <div className="leanback-row" id="row-apps">
                  <LeanbackRailButton
                    id="rail-apps"
                    label={t.railApps}
                    seeAllText={t.seeAll}
                    icon={<Grid size={22} color="#ffffff" />}
                    iconClass="red-circle"
                    isFocused={focusedId === 'rail-apps'}
                    onFocus={() => setFocusedId('rail-apps')}
                    onClick={() => {
                      const r = navRows.find(x => x.railId === 'rail-apps');
                      if (r) handleRailClick(r);
                    }}
                  />
                  <div className="row-cards-scroll">
                    {featuredAppsRow1.map(app => (
                      <LeanbackAppCard
                        key={app.id}
                        app={app}
                        isFocused={focusedId === app.id}
                        onFocus={() => setFocusedId(app.id)}
                        onClick={() => openOttApp(app)}
                      />
                    ))}
                  </div>
                </div>

                {/* ROW 1: WIDGETS & OTT (Desktop App Only) */}
                <div className="leanback-row" id="row-widgets">
                  <LeanbackRailButton
                    id="rail-widgets"
                    label={t.railWidgets}
                    seeAllText={t.seeAll}
                    icon={<Flame size={22} color="#ffffff" />}
                    iconClass="cyan-square"
                    isFocused={focusedId === 'rail-widgets'}
                    onFocus={() => setFocusedId('rail-widgets')}
                    onClick={() => {
                      const r = navRows.find(x => x.railId === 'rail-widgets');
                      if (r) handleRailClick(r);
                    }}
                  />
                  <div className="row-cards-scroll">
                    {featuredAppsRow2.map(app => (
                      <LeanbackAppCard
                        key={app.id}
                        app={app}
                        isFocused={focusedId === app.id}
                        onFocus={() => setFocusedId(app.id)}
                        onClick={() => openOttApp(app)}
                      />
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* ROW 2: LIVE TV (BANGLADESH) (Blue Screen Rail + Somoy, Jamuna, T Sports, BTV, NTV, RTV) */}
            <div className="leanback-row" id="row-bd">
              <LeanbackRailButton
                id="rail-bd"
                label={t.railBd}
                seeAllText={t.seeAll}
                badge={`${bdChannels.length} BD`}
                icon={<Tv size={22} color="#ffffff" />}
                iconClass="blue-square"
                isFocused={focusedId === 'rail-bd'}
                onFocus={() => setFocusedId('rail-bd')}
                onClick={() => {
                  const r = navRows.find(x => x.railId === 'rail-bd');
                  if (r) handleRailClick(r);
                }}
              />
              <div className="row-cards-scroll">
                {bdChannels.map(c => (
                  <LeanbackChannelCard
                    key={c.id}
                    channel={c}
                    isFocused={focusedId === c.id}
                    isFav={favorites.includes(c.id)}
                    onPlay={() => {
                      setActive(c);
                      showOsd(c.name, c.group || 'Live TV', c.logo);
                    }}
                    onFocus={() => setFocusedId(c.id)}
                    onFav={() => toggleFav(c)}
                    onDelete={() => deleteChannel(c.id)}
                  />
                ))}
              </div>
            </div>

            {/* ROW 3: INDIAN TV (Colors Bangla, Jalsha Movies, Star Sports, Goldmines) */}
            <div className="leanback-row" id="row-india">
              <LeanbackRailButton
                id="rail-india"
                label={t.railIndia}
                seeAllText={t.seeAll}
                badge={`${indianChannels.length} IN`}
                icon={<Sparkles size={22} color="#ffffff" />}
                iconClass="purple-square"
                isFocused={focusedId === 'rail-india'}
                onFocus={() => setFocusedId('rail-india')}
                onClick={() => {
                  const r = navRows.find(x => x.railId === 'rail-india');
                  if (r) handleRailClick(r);
                }}
              />
              <div className="row-cards-scroll">
                {indianChannels.map(c => (
                  <LeanbackChannelCard
                    key={c.id}
                    channel={c}
                    isFocused={focusedId === c.id}
                    isFav={favorites.includes(c.id)}
                    onPlay={() => {
                      setActive(c);
                      showOsd(c.name, c.group || 'Live TV', c.logo);
                    }}
                    onFocus={() => setFocusedId(c.id)}
                    onFav={() => toggleFav(c)}
                    onDelete={() => deleteChannel(c.id)}
                  />
                ))}
              </div>
            </div>

            {/* ROW 4: SPORTS (T Sports, Star Sports 1, Red Bull TV, DD Sports) */}
            <div className="leanback-row" id="row-sports">
              <LeanbackRailButton
                id="rail-sports"
                label={t.railSports}
                seeAllText={t.seeAll}
                badge={`${sportsChannels.length}`}
                icon={<Trophy size={22} color="#ffffff" />}
                iconClass="green-square"
                isFocused={focusedId === 'rail-sports'}
                onFocus={() => setFocusedId('rail-sports')}
                onClick={() => {
                  const r = navRows.find(x => x.railId === 'rail-sports');
                  if (r) handleRailClick(r);
                }}
              />
              <div className="row-cards-scroll">
                {sportsChannels.map(c => (
                  <LeanbackChannelCard
                    key={c.id}
                    channel={c}
                    isFocused={focusedId === c.id}
                    isFav={favorites.includes(c.id)}
                    onPlay={() => {
                      setActive(c);
                      showOsd(c.name, c.group || 'Live TV', c.logo);
                    }}
                    onFocus={() => setFocusedId(c.id)}
                    onFav={() => toggleFav(c)}
                    onDelete={() => deleteChannel(c.id)}
                  />
                ))}
              </div>
            </div>

            {/* ROW 5: MOVIES & CINEMA */}
            <div className="leanback-row" id="row-movies">
              <LeanbackRailButton
                id="rail-movies"
                label={t.railMovies}
                seeAllText={t.seeAll}
                icon={<Film size={22} color="#ffffff" />}
                iconClass="orange-square"
                isFocused={focusedId === 'rail-movies'}
                onFocus={() => setFocusedId('rail-movies')}
                onClick={() => {
                  const r = navRows.find(x => x.railId === 'rail-movies');
                  if (r) handleRailClick(r);
                }}
              />
              <div className="row-cards-scroll">
                {movieChannels.map(c => (
                  <LeanbackChannelCard
                    key={c.id}
                    channel={c}
                    isFocused={focusedId === c.id}
                    isFav={favorites.includes(c.id)}
                    onPlay={() => {
                      setActive(c);
                      showOsd(c.name, c.group || 'Live TV', c.logo);
                    }}
                    onFocus={() => setFocusedId(c.id)}
                    onFav={() => toggleFav(c)}
                    onDelete={() => deleteChannel(c.id)}
                  />
                ))}
              </div>
            </div>

            {/* ROW 6: NEWS 24/7 */}
            <div className="leanback-row" id="row-news">
              <LeanbackRailButton
                id="rail-news"
                label={t.railNews}
                seeAllText={t.seeAll}
                icon={<Newspaper size={22} color="#ffffff" />}
                iconClass="crimson-square"
                isFocused={focusedId === 'rail-news'}
                onFocus={() => setFocusedId('rail-news')}
                onClick={() => {
                  const r = navRows.find(x => x.railId === 'rail-news');
                  if (r) handleRailClick(r);
                }}
              />
              <div className="row-cards-scroll">
                {newsChannels.map(c => (
                  <LeanbackChannelCard
                    key={c.id}
                    channel={c}
                    isFocused={focusedId === c.id}
                    isFav={favorites.includes(c.id)}
                    onPlay={() => {
                      setActive(c);
                      showOsd(c.name, c.group || 'Live TV', c.logo);
                    }}
                    onFocus={() => setFocusedId(c.id)}
                    onFav={() => toggleFav(c)}
                    onDelete={() => deleteChannel(c.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Floating Toast Notification */}
        {message && (
          <div className="leanback-toast" onClick={() => setMessage('')}>
            <span>{message}</span>
            <X size={15} />
          </div>
        )}
      </main>

      {/* FULLSCREEN TV VIDEO PLAYER OVERLAY */}
      {active && (
        <div className={`tv-player-overlay ${isTheaterMode ? 'theater-mode' : ''}`} ref={playerOverlayRef}>
          {/* Top Player HUD */}
          <div className="tv-player-hud">
            <button className="tv-round-btn" title="Back to TOFUN (Esc)" onClick={closePlayer}>
              <ChevronLeft size={22} />
            </button>

            <div className="tv-player-meta">
              {active.logo && (
                <img
                  src={active.logo}
                  alt=""
                  className="tv-player-logo"
                  onError={e => (e.currentTarget.style.display = 'none')}
                />
              )}
              <div>
                <b>{active.name}</b>
                <span className="tv-badge-pill">{active.group || 'Live TV'}</span>
              </div>
            </div>

            <div className="tv-player-controls">
              <button
                className={`tv-round-btn ${showQuickDrawer ? 'fav-on' : ''}`}
                title="Quick Channel Guide (C / Menu)"
                onClick={() => setShowQuickDrawer(prev => !prev)}
              >
                <ListVideo size={18} />
              </button>
              <button className="tv-round-btn" title="Previous Channel (Up Arrow)" onClick={prevChannel}>
                <ChevronLeft size={18} />
              </button>
              <button className="tv-round-btn" title="Next Channel (Down Arrow)" onClick={nextChannel}>
                <ChevronRight size={18} />
              </button>
              <button
                className={`tv-round-btn ${isMuted ? 'fav-on' : ''}`}
                title="Mute / Unmute (M)"
                onClick={toggleMute}
              >
                {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
              <button
                className={`tv-round-btn ${favorites.includes(active.id) ? 'fav-on' : ''}`}
                title="Favorite"
                onClick={() => toggleFav(active)}
              >
                <Heart size={18} fill={favorites.includes(active.id) ? 'currentColor' : 'none'} />
              </button>
              {active.webUrl && (
                <button
                  className="tv-round-btn web-btn"
                  title="Open Official Website (🌐)"
                  onClick={() => window.open(active.webUrl, '_blank')}
                  style={{ width: 'auto', padding: '0 10px', gap: '5px' }}
                >
                  <Globe2 size={16} />
                  <span style={{ fontSize: '11px', fontWeight: 700 }}>Web</span>
                </button>
              )}
              <button
                className={`tv-round-btn ${isFullscreen ? 'fav-on' : ''}`}
                title="Full Screen Display (F)"
                onClick={toggleFullscreen}
              >
                {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
              </button>
              <button className="tv-round-btn close" title="Exit Player (Esc)" onClick={closePlayer}>
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Video Container */}
          <div className="tv-video-container">
            {active.url && active.url.includes('youtube.com/embed/') ? (
              <iframe
                key={active.id}
                src={active.url}
                title={active.name}
                style={{ width: '100%', height: '100%', border: 'none', background: '#000' }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <video
                ref={videoRef}
                controls
                autoPlay
                playsInline
                preload="auto"
                onPlay={() => {
                  setIsPlaying(true);
                  setIsLoadingStream(false);
                }}
                onPause={() => setIsPlaying(false)}
                onVolumeChange={() => {
                  if (videoRef.current) setIsMuted(videoRef.current.muted);
                }}
                onLoadedData={() => {
                  setIsLoadingStream(false);
                  setStreamError(false);
                }}
                onCanPlay={() => {
                  setIsLoadingStream(false);
                  setStreamError(false);
                }}
                onPlaying={() => {
                  setIsLoadingStream(false);
                  setStreamError(false);
                }}
                onError={() => {
                  setIsLoadingStream(false);
                  setStreamError(true);
                }}
              />
            )}

            {/* LIVE STREAM BUFFERING SPINNER */}
            {isLoadingStream && !streamError && (
              <div className="tv-player-loading">
                <div className="tv-spinner"></div>
                <span>{t.buffering} {active.name}...</span>
              </div>
            )}

            {/* ON-SCREEN OSD BANNER */}
            {playerOsd && (
              <div className="tv-player-osd">
                {playerOsd.logo && (
                  <img
                    src={playerOsd.logo}
                    alt=""
                    className="osd-logo"
                    onError={e => (e.currentTarget.style.display = 'none')}
                  />
                )}
                <div className="osd-info">
                  <span className="osd-title">{playerOsd.title}</span>
                  {playerOsd.sub && <span className="osd-sub">{playerOsd.sub}</span>}
                </div>
              </div>
            )}

            {/* QUICK CHANNEL GUIDE DRAWER */}
            {showQuickDrawer && (
              <div className="tv-quick-drawer">
                <div className="drawer-head">
                  <h3><Tv size={20} color="#3b82f6" /> {t.channelGuide}</h3>
                  <button className="tv-round-btn" onClick={() => setShowQuickDrawer(false)}>
                    <X size={18} />
                  </button>
                </div>
                <div className="drawer-search">
                  <input
                    placeholder={t.filterChannels}
                    value={drawerQuery}
                    onChange={e => setDrawerQuery(e.target.value)}
                    autoFocus
                  />
                </div>
                <div className="drawer-list">
                  {channels
                    .filter(c => !drawerQuery || c.name.toLowerCase().includes(drawerQuery.toLowerCase()))
                    .map(c => (
                      <button
                        key={c.id}
                        className={`drawer-item ${active.id === c.id ? 'now-playing' : ''}`}
                        onClick={() => {
                          setActive(c);
                          showOsd(c.name, c.group || 'Live TV', c.logo);
                        }}
                      >
                        {c.logo ? (
                          <img src={c.logo} alt="" onError={e => (e.currentTarget.style.display = 'none')} />
                        ) : (
                          <Tv size={18} />
                        )}
                        <div>
                          <div style={{ fontWeight: active.id === c.id ? 'bold' : 'normal' }}>{c.name}</div>
                          <small style={{ color: '#94a3b8' }}>{c.group || 'Live'}</small>
                        </div>
                      </button>
                    ))}
                </div>
              </div>
            )}

            {streamError && (
              <div className="tv-stream-error">
                <Tv size={42} />
                <h3>{t.streamUnavailable}</h3>
                <p>{t.streamOfflineDesc}</p>
                <button className="tv-btn primary" onClick={nextChannel}>
                  {t.nextChannelBtn} <ChevronRight size={16} />
                </button>
              </div>
            )}
            <div className="tv-player-tips">
              TOFUN • <b>↑ / ↓</b> Channel change • <b>← / →</b> Volume • <b>Space / OK</b> Play/Pause • <b>F</b> Full Display • <b>C</b> Channel Guide • <b>Esc</b> Exit
            </div>
          </div>
        </div>
      )}

      {/* IN-APP OTT EXPERIENCE OVERLAY (CHORKI, TOFFEE, PLAY STORE, YOUTUBE, NETFLIX, ETC.) */}
      {activeOtt && (
        <div className={`tv-ott-overlay ${isFullscreen ? 'fullscreen' : ''}`}>
          {/* Top Control Bar */}
          <div className="tv-ott-header">
            <div className="tv-ott-header-left">
              <button
                className="tv-round-btn"
                title="Back to TOFUN (Esc)"
                onClick={closeOtt}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                className="tv-round-btn tv-ott-home-btn"
                title={t.home}
                onClick={homeSpatial}
                style={{ background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', border: '1px solid #60a5fa', color: '#fff', gap: '6px', padding: '0 14px', width: 'auto', borderRadius: '14px', display: 'flex', alignItems: 'center' }}
              >
                <Home size={18} />
                <span style={{ fontSize: '13px', fontWeight: 700 }}>{t.home}</span>
              </button>

              {ottMode === 'web' && (
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                  <button
                    className="tv-round-btn"
                    title="পিছনে যান (Back)"
                    onClick={() => {
                      const wv = document.getElementById('ott-browser-webview') as any;
                      if (wv && typeof wv.goBack === 'function' && wv.canGoBack()) wv.goBack();
                      else {
                        const ifr = document.getElementById('ott-browser-iframe') as HTMLIFrameElement;
                        try { ifr?.contentWindow?.history.back(); } catch {}
                      }
                    }}
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    className="tv-round-btn"
                    title="সামনে যান (Forward)"
                    onClick={() => {
                      const wv = document.getElementById('ott-browser-webview') as any;
                      if (wv && typeof wv.goForward === 'function' && wv.canGoForward()) wv.goForward();
                      else {
                        const ifr = document.getElementById('ott-browser-iframe') as HTMLIFrameElement;
                        try { ifr?.contentWindow?.history.forward(); } catch {}
                      }
                    }}
                  >
                    <ChevronRight size={18} />
                  </button>
                  <button
                    className="tv-round-btn"
                    title="হোম পেজে যান"
                    onClick={() => {
                      const wv = document.getElementById('ott-browser-webview') as any;
                      if (wv) wv.src = activeOtt.webUrl || '';
                      else {
                        const ifr = document.getElementById('ott-browser-iframe') as HTMLIFrameElement;
                        if (ifr) ifr.src = activeOtt.webUrl || '';
                      }
                    }}
                  >
                    <Tv size={16} />
                  </button>
                </div>
              )}

              <div className="tv-ott-brand">
                <div className="tv-ott-logo-pill">
                  {activeOtt.id === 'app-playstore' || activeOtt.id === 'rail-playstore' ? (
                    <PlayStoreIcon size={22} />
                  ) : (
                    <Play size={18} color="#00d2ff" />
                  )}
                </div>
                <div>
                  <b>{activeOtt.name}</b>
                  <small>{activeOtt.subtitle || 'OTT Platform'}</small>
                </div>
              </div>
            </div>

            <div className="tv-ott-tabs">
              <button
                className={`tv-ott-tab-btn ${ottMode === 'web' ? 'active' : ''}`}
                onClick={() => setOttMode('web')}
              >
                <Globe2 size={16} />
                <span>{t.webApp}</span>
              </button>
              {activeOtt.url && (
                <button
                  className={`tv-ott-tab-btn ${ottMode === 'stream' ? 'active' : ''}`}
                  onClick={() => setOttMode('stream')}
                >
                  <Film size={16} />
                  <span>{t.directLiveStream}</span>
                </button>
              )}
            </div>

            <div className="tv-ott-header-right">
              {activeOtt.webUrl && (
                <button
                  className="tv-round-btn window-btn"
                  title={t.separateWindow}
                  onClick={() => {
                    if (window.sazibApi?.openOttWindow) {
                      window.sazibApi.openOttWindow({ url: activeOtt.webUrl || '', title: activeOtt.name });
                      showOsd(`📺 ${t.separateWindow}`, activeOtt.name);
                    } else {
                      window.open(activeOtt.webUrl, '_blank', 'width=1320,height=800');
                    }
                  }}
                >
                  <MonitorPlay size={16} />
                  <span>{t.separateWindow}</span>
                </button>
              )}

              {activeOtt.webUrl && (
                <button
                  className="tv-round-btn external-btn"
                  title={t.openInChrome}
                  onClick={() => {
                    if (window.sazibApi?.openExternal) {
                      window.sazibApi.openExternal(activeOtt.webUrl || '');
                    } else {
                      window.open(activeOtt.webUrl, '_blank');
                    }
                  }}
                >
                  <ExternalLink size={16} />
                  <span>{t.openInChrome}</span>
                </button>
              )}
              <button
                className="tv-round-btn"
                title="Reload (R)"
                onClick={() => {
                  setIsOttIframeLoading(true);
                  const wv = document.getElementById('ott-browser-webview') as any;
                  if (wv && typeof wv.reload === 'function') {
                    wv.reload();
                  } else {
                    const iframe = document.getElementById('ott-browser-iframe') as HTMLIFrameElement;
                    if (iframe) iframe.src = activeOtt.webUrl || '';
                  }
                }}
              >
                <RefreshCw size={17} />
              </button>
              <button
                className={`tv-round-btn ${isFullscreen ? 'fav-on' : ''}`}
                title="Full Screen Display (F)"
                onClick={toggleFullscreen}
              >
                {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
              </button>
              <button
                className="tv-round-btn close"
                title="Exit (Esc)"
                onClick={closeOtt}
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* OTT Content Body */}
          <div className="tv-ott-body">
            {ottMode === 'web' ? (
              <div className="tv-ott-web-container">
                {typeof window !== 'undefined' && (window.sazibApi || navigator.userAgent.includes('Electron')) ? (
                  <>
                    {isOttIframeLoading && (
                      <div
                        className="tv-ott-loading-pill"
                        onClick={() => setIsOttIframeLoading(false)}
                        style={{ cursor: 'pointer', pointerEvents: 'auto' }}
                        title="ক্লিক করে বন্ধ করুন"
                      >
                        <div className="loading-spinner"></div>
                        <span>{activeOtt.name} {t.opening}</span>
                      </div>
                    )}
                    <webview
                      id="ott-browser-webview"
                      src={activeOtt.webUrl}
                      partition="persist:sazib_tv_ott"
                      useragent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36"
                      allowpopups={true}
                      webpreferences="contextIsolation=false, nodeIntegration=false, webSecurity=false"
                      className="tv-ott-iframe"
                      onLoad={() => setIsOttIframeLoading(false)}
                    ></webview>
                  </>
                ) : (activeOtt.id === 'app-youtube' || activeOtt.id === 'app-ytmusic') ? (
                  /* 100% WORKING IN-APP YOUTUBE PLAYER FOR WEB BROWSERS */
                  <div className="ott-web-yt-studio">
                    <form
                      className="ott-yt-toolbar"
                      onSubmit={(e) => {
                        e.preventDefault();
                        const embed = extractYoutubeEmbed(ytInput);
                        if (embed) {
                          setYtEmbedUrl(embed);
                          showOsd('▶️ YouTube', t.playBtn);
                        } else if (ytInput.trim()) {
                          launchOttExternal(`https://www.youtube.com/results?search_query=${encodeURIComponent(ytInput.trim())}`, 'YouTube Search');
                        }
                      }}
                    >
                      <div className="ott-yt-search-wrap">
                        <Search size={16} color="#94a3b8" />
                        <input
                          type="text"
                          placeholder={t.ytPlaceholder}
                          value={ytInput}
                          onChange={(e) => setYtInput(e.target.value)}
                        />
                      </div>
                      <button type="submit" className="tv-btn primary" style={{ height: '38px', padding: '0 16px' }}>
                        <Play size={15} /> {t.playSearch}
                      </button>
                      <button
                        type="button"
                        className="tv-btn secondary"
                        style={{ height: '38px', padding: '0 14px' }}
                        onClick={() => launchOttExternal(activeOtt.webUrl || 'https://www.youtube.com', activeOtt.name)}
                      >
                        <ExternalLink size={15} /> {t.openFull} {activeOtt.name}
                      </button>
                    </form>

                    <div className="ott-yt-quick-chips">
                      <button onClick={() => setYtEmbedUrl('https://www.youtube.com/embed/jfKfPfyJRdk?autoplay=1&rel=0')}>🎵 Live Music 24/7</button>
                      <button onClick={() => setYtEmbedUrl('https://www.youtube.com/embed/live_stream?channel=UCxHoBXkY88Tb8z1Ssj6CWsQ&autoplay=1')}>📺 Somoy TV Live</button>
                      <button onClick={() => setYtEmbedUrl('https://www.youtube.com/embed/live_stream?channel=UCN6sm8iHiPd0cnoUardDAnw&autoplay=1')}>📰 Jamuna TV Live</button>
                      <button onClick={() => launchOttExternal('https://www.youtube.com/results?search_query=Bangla+New+Natok+2026', 'Bangla Natok')}>🎬 বাংলা নাটক</button>
                      <button onClick={() => launchOttExternal('https://www.youtube.com/results?search_query=Live+Cricket+Highlights', 'Cricket Highlights')}>🏏 ক্রিকেট হাইলাইটস</button>
                    </div>

                    <div className="ott-yt-frame-wrap">
                      <iframe
                        id="ott-browser-iframe"
                        src={ytEmbedUrl}
                        title={activeOtt.name}
                        className="tv-ott-iframe"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                        allowFullScreen
                      />
                    </div>
                  </div>
                ) : (
                  /* CUSTOMER-READY OTT LAUNCH & STREAM HUB FOR WEB BROWSERS (NO BLOCKED IFRAME!) */
                  <div className="ott-web-launcher-hub">
                    <div
                      className="ott-launcher-card"
                      style={{ borderColor: activeOtt.textColor ? `${activeOtt.textColor}55` : 'rgba(59, 130, 246, 0.35)' }}
                    >
                      <div className="ott-launcher-hero">
                        <div
                          className="ott-launcher-icon"
                          style={{
                            background: activeOtt.bgColor || '#1e293b',
                            color: activeOtt.textColor || '#ffffff',
                            border: `1px solid ${activeOtt.textColor || '#38bdf8'}44`
                          }}
                        >
                          {activeOtt.logo ? (
                            <img src={activeOtt.logo} alt={activeOtt.name} onError={e => (e.currentTarget.style.display = 'none')} />
                          ) : (
                            <span style={{ fontSize: '26px', fontWeight: 900 }}>{activeOtt.name.charAt(0)}</span>
                          )}
                        </div>
                        <div className="ott-launcher-info">
                          <div className="ott-verified-pill">
                            <ShieldCheck size={13} /> {t.ottVerified}
                          </div>
                          <h2>{activeOtt.name}</h2>
                          <p>{activeOtt.description || activeOtt.subtitle || 'Watch your favorite movies, dramas, web series and live sports.'}</p>
                        </div>
                      </div>

                      <div className="ott-launcher-actions">
                        {activeOtt.webUrl && (
                          <button
                            className="ott-launch-primary-btn"
                            onClick={() => launchOttExternal(activeOtt.webUrl || '', activeOtt.name)}
                          >
                            <ExternalLink size={20} />
                            <span>🚀 {activeOtt.name} • {t.ottOpenUse}</span>
                          </button>
                        )}
                        {activeOtt.url && (
                          <button
                            className="ott-launch-stream-btn"
                            onClick={() => setOttMode('stream')}
                          >
                            <Play size={19} />
                            <span>📺 {t.ottWatchLiveInApp}</span>
                          </button>
                        )}
                      </div>

                      <div className="ott-launcher-note">
                        💡 নিরাপত্তা, নিজের অ্যাকাউন্টে লগইন এবং ফুল এইচডি/৪কে (DRM) ভিডিও প্লেব্যাকের জন্য <b>{activeOtt.name}</b> সরাসরি অফিসিয়াল অ্যাপ/উইন্ডোতে চালু হবে যাতে কোনো বাফারিং বা ব্লকিং ছাড়াই দেখতে পারেন।
                      </div>

                      {/* Direct Stream / Video Link Player inside OTT Hub */}
                      <form
                        className="ott-custom-play-box"
                        onSubmit={(e) => {
                          e.preventDefault();
                          const link = ottCustomLink.trim();
                          if (!link) return;
                          const ytEmbed = extractYoutubeEmbed(link);
                          if (ytEmbed) {
                            setYtEmbedUrl(ytEmbed);
                            const ytApp = ALL_STORE_APPS.find(a => a.id === 'app-youtube');
                            if (ytApp) setActiveOtt(ytApp);
                            return;
                          }
                          setActiveOtt({ ...activeOtt, url: link });
                          setOttMode('stream');
                          showOsd('▶️ কাস্টম স্ট্রিম চালু হয়েছে', activeOtt.name);
                        }}
                      >
                        <input
                          type="text"
                          placeholder={t.ottCustomLinkPh}
                          value={ottCustomLink}
                          onChange={(e) => setOttCustomLink(e.target.value)}
                        />
                        <button type="submit" className="tv-btn primary" style={{ height: '40px', padding: '0 16px', whiteSpace: 'nowrap' }}>
                          <Play size={15} /> {t.playBtn}
                        </button>
                      </form>

                      {/* Quick Switch Popular OTT Platforms */}
                      <div className="ott-quick-switch-row">
                        <span className="ott-quick-label">{t.popularOtt}</span>
                        {['app-netflix', 'app-chorki', 'app-toffee', 'app-hoichoi', 'app-youtube', 'app-prime', 'app-bongo', 'app-tsports'].map(id => {
                          const targetApp = ALL_STORE_APPS.find(a => a.id === id);
                          if (!targetApp) return null;
                          return (
                            <button
                              key={id}
                              type="button"
                              className={`ott-quick-chip ${activeOtt.id === id ? 'active' : ''}`}
                              onClick={() => openOttApp(targetApp, 'web')}
                            >
                              {targetApp.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="tv-ott-stream-container">
                <video
                  ref={ottVideoRef}
                  controls
                  autoPlay
                  playsInline
                  className="tv-video-element"
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* GOOGLE PLAY STORE REMOVED FROM UI */}
      {showPlayStoreHub && (
        <div className="tv-store-overlay">
          {/* Store Header */}
          <div className="tv-store-header">
            <div className="tv-store-brand">
              <PlayStoreIcon size={36} />
              <div>
                <h1>Google Play Store</h1>
                <span>ANDROID TV APP STORE & HUB</span>
              </div>
            </div>

            {/* Google User Profile / Login */}
            <div className="tv-store-google-account">
              {googleUser ? (
                <div className="tv-google-user-pill" onClick={() => setShowGoogleModal(true)} title="Google Account Info & Settings">
                  <div className="tv-google-avatar">
                    {googleUser.name ? googleUser.name.charAt(0).toUpperCase() : 'G'}
                  </div>
                  <div>
                    <div style={{ color: '#fff', fontSize: '12.5px', lineHeight: 1.2 }}>{googleUser.name}</div>
                    <small style={{ color: '#93c5fd', fontSize: '10px' }}>{googleUser.email}</small>
                  </div>
                </div>
              ) : (
                <button className="tv-google-login-btn" onClick={() => setShowGoogleModal(true)}>
                  <GoogleGIcon size={18} />
                  <span>গুগল অ্যাকাউন্টে সাইন ইন করুন</span>
                </button>
              )}

              <button
                className="tv-round-btn close"
                title="Exit Play Store (Esc)"
                onClick={() => setShowPlayStoreHub(false)}
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Store Categories Tab Bar */}
          <div className="tv-store-tabs">
            {[
              { id: 'all', label: t.storeAll },
              { id: 'ott', label: t.storeOtt },
              { id: 'live', label: t.storeLive },
              { id: 'music', label: t.storeMusic },
              { id: 'tools', label: t.storeTools },
              { id: 'installed', label: `${t.storeInstalled} (${installedAppIds.length})` },
              { id: 'custom', label: t.storeCustom },
              { id: 'web', label: t.storeWeb }
            ].map(tab => (
              <button
                key={tab.id}
                className={`tv-store-tab ${storeCategory === tab.id ? 'active' : ''}`}
                onClick={() => setStoreCategory(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Store Body */}
          <div className="tv-store-body">
            {/* Search Input Bar */}
            {storeCategory !== 'web' && storeCategory !== 'custom' && (
              <div style={{ marginBottom: '22px', maxWidth: '420px' }}>
                <input
                  placeholder={t.storeSearchPh}
                  value={storeSearch}
                  onChange={e => setStoreSearch(e.target.value)}
                  style={{
                    width: '100%',
                    height: '42px',
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '12px',
                    color: '#ffffff',
                    padding: '0 16px',
                    fontSize: '13px',
                    outline: 'none'
                  }}
                />
              </div>
            )}

            {storeCategory === 'web' ? (
              <div style={{ width: '100%', height: 'calc(100vh - 190px)', background: '#fff', borderRadius: '16px', overflow: 'hidden' }}>
                <iframe
                  src="https://play.google.com/store/apps"
                  title="Google Play Store Official Web"
                  style={{ width: '100%', height: '100%', border: 'none' }}
                />
              </div>
            ) : storeCategory === 'custom' ? (
              <div className="tv-store-custom-box">
                <h3>➕ যেকোনো ওয়েব অ্যাপ বা ওটিটি টিভি তে ইনস্টল করুন</h3>
                <p>পছন্দের যেকোনো ওটিটি বা ওয়েবসাইটের নাম ও লিঙ্ক দিয়ে টিভি হোমস্ক্রিনে নিজস্ব অ্যাপ হিসেবে ইনস্টল করুন।</p>
                
                <div className="tv-store-form-group">
                  <label>অ্যাপের নাম (App Name)</label>
                  <input
                    placeholder="যেমন: Facebook Watch, Dailymotion, Sonyliv"
                    value={customAppName}
                    onChange={e => setCustomAppName(e.target.value)}
                  />
                </div>

                <div className="tv-store-form-group">
                  <label>ওয়েবসাইট বা স্ট্রিম লিঙ্ক (Web / Stream URL)</label>
                  <input
                    placeholder="https://www.example.com"
                    value={customAppUrl}
                    onChange={e => setCustomAppUrl(e.target.value)}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '20px' }}>
                  <div className="tv-store-form-group">
                    <label>ক্যাটেগরি (Category)</label>
                    <select
                      value={customAppCategory}
                      onChange={e => setCustomAppCategory(e.target.value as any)}
                    >
                      <option value="ott">ওটিটি ও সিনেমা</option>
                      <option value="live">লাইভ টিভি</option>
                      <option value="music">মিউজিক</option>
                      <option value="tools">টুলস ও প্লেয়ার</option>
                    </select>
                  </div>

                  <div className="tv-store-form-group">
                    <label>হোমস্ক্রিন রো (Target Row)</label>
                    <select
                      value={customAppRow}
                      onChange={e => setCustomAppRow(e.target.value as any)}
                    >
                      <option value="apps">Apps Row (উপরের রো)</option>
                      <option value="widgets">Widgets Row (নিচের রো)</option>
                    </select>
                  </div>
                </div>

                <button
                  className="tv-btn primary"
                  style={{ width: '100%', height: '44px' }}
                  onClick={handleInstallCustomApp}
                >
                  📥 অ্যাপ ইনস্টল করে টিভিতে যুক্ত করুন
                </button>
              </div>
            ) : (
              <div className="tv-store-grid">
                {filteredStoreApps.map(app => {
                  const isInstalled = installedAppIds.includes(app.id);
                  const isInstalling = installingAppId === app.id;
                  return (
                    <div key={app.id} className="tv-store-card">
                      <div className="tv-store-card-head">
                        <div className="tv-store-app-icon" style={{ background: app.bgColor || '#1e293b' }}>
                          {app.logo ? (
                            <img src={app.logo} alt="" onError={e => (e.currentTarget.style.display = 'none')} />
                          ) : (
                            <Play size={24} color={app.textColor || '#00d2ff'} />
                          )}
                        </div>
                        <div className="tv-store-app-meta">
                          <h4 className="tv-store-app-name">{app.name}</h4>
                          <p className="tv-store-app-dev">{app.developer}</p>
                          <div className="tv-store-app-stats">
                            <span className="tv-store-rating">★ {app.rating}</span>
                            <span>• {app.downloads}</span>
                            <span>• {app.size}</span>
                          </div>
                        </div>
                      </div>
                      <p className="tv-store-desc">{app.description}</p>

                      {isInstalling && (
                        <div style={{ marginBottom: '10px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#34d399', fontWeight: 600 }}>
                            <span>ডাউনলোড ও ইনস্টল হচ্ছে...</span>
                            <span>{installProgress}%</span>
                          </div>
                          <div className="tv-store-progress-track">
                            <div className="tv-store-progress-fill" style={{ width: `${installProgress}%` }}></div>
                          </div>
                        </div>
                      )}

                      <div className="tv-store-card-actions">
                        {isInstalled ? (
                          <>
                            <button
                              className="tv-store-btn open"
                              onClick={() => {
                                setShowPlayStoreHub(false);
                                openOttApp(app);
                              }}
                            >
                              <Play size={15} />
                              <span>ওপেন করুন</span>
                            </button>
                            <button
                              className="tv-store-btn uninstall"
                              title="টিভি থেকে আনইনস্টল করুন"
                              onClick={() => uninstallStoreApp(app.id, app.name)}
                            >
                              <Trash2 size={15} />
                            </button>
                          </>
                        ) : (
                          <button
                            className={`tv-store-btn ${isInstalling ? 'installing' : 'install'}`}
                            disabled={isInstalling}
                            onClick={() => installStoreApp(app)}
                          >
                            <Download size={15} />
                            <span>{isInstalling ? 'ইনস্টল হচ্ছে...' : 'ইনস্টল করুন'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* SAZIB TV ACCOUNT LOGIN / SIGN UP / PROFILE MODAL */}
      {showAccountModal && (
        <div className="tv-modal-backdrop" onClick={() => setShowAccountModal(false)}>
          <div className="tv-modal account-auth-modal" style={{ maxWidth: '460px' }} onClick={e => e.stopPropagation()}>
            <div className="tv-modal-head" style={{ marginBottom: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div className="account-modal-icon-badge">
                  {currentUser ? <ShieldCheck size={22} color="#4ade80" /> : <User size={22} color="#60a5fa" />}
                </div>
                <div>
                  <span className="tv-badge-pill">{t.accountBadgePill}</span>
                  <h2 style={{ fontSize: '20px', margin: '2px 0 0' }}>
                    {currentUser ? t.myAccount : (authTab === 'login' ? t.accountLogin : t.createAccount)}
                  </h2>
                </div>
              </div>
              <button className="tv-round-btn" onClick={() => setShowAccountModal(false)}>
                <X size={18} />
              </button>
            </div>

            {currentUser ? (
              <div className="account-profile-card">
                <div className="account-profile-header">
                  <div className="account-avatar-large">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ margin: 0, color: '#fff', fontSize: '18px' }}>{currentUser.name}</h3>
                    <div style={{ color: '#93c5fd', fontSize: '13px', marginTop: '2px' }}>{currentUser.phone || currentUser.identifier}</div>
                    {currentUser.email && (
                      <div style={{ color: '#94a3b8', fontSize: '12px' }}>{currentUser.email}</div>
                    )}
                    <div className="account-member-badge">
                      <ShieldCheck size={13} /> {currentUser.plan || t.memberAccessBadge} • {currentUser.activationCode || 'Verified'}
                    </div>
                  </div>
                </div>

                {(currentUser.address || currentUser.expiresAt) && (
                  <div style={{ background: 'rgba(15,23,42,0.7)', border: '1px solid rgba(148,163,184,0.2)', borderRadius: '10px', padding: '10px 12px', marginTop: '12px', fontSize: '12px', color: '#cbd5e1', display: 'grid', gap: '4px' }}>
                    {currentUser.address && <div><strong>{t.addressLabel}</strong> {currentUser.address}</div>}
                    {currentUser.expiresAt && <div><strong>{t.expiryLabel}</strong> {currentUser.expiresAt}</div>}
                  </div>
                )}

                {/* Support WhatsApp & Payment Info inside Profile */}
                <div style={{ background: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(56, 189, 248, 0.25)', borderRadius: '12px', padding: '12px 14px', marginTop: '12px', fontSize: '13px', color: '#e2e8f0', display: 'grid', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                    <div>
                      <span style={{ color: '#4ade80', fontWeight: 700 }}>{t.supportWhatsAppLabel}</span>{' '}
                      <a href="https://wa.me/8801614703406" target="_blank" rel="noopener noreferrer" style={{ color: '#93c5fd', fontWeight: 700, textDecoration: 'none' }}>
                        01614703406
                      </a>
                    </div>
                    <button
                      type="button"
                      className="tv-btn secondary"
                      style={{ padding: '4px 10px', fontSize: '11px', height: 'auto' }}
                      onClick={() => {
                        navigator.clipboard?.writeText('01614703406');
                        showOsd(t.copiedTitle, '01614703406');
                      }}
                    >
                      <Copy size={12} /> {t.copyBtn}
                    </button>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', borderTop: '1px solid rgba(148,163,184,0.15)', paddingTop: '8px' }}>
                    <div>
                      <span style={{ color: '#fbbf24', fontWeight: 700 }}>{t.paymentNumberLabel}</span>{' '}
                      <strong style={{ color: '#fff' }}>01614703406</strong>{' '}
                      <span style={{ color: '#f472b6', fontSize: '12px', fontWeight: 600 }}>{t.nagodBkashNote}</span>
                    </div>
                    <button
                      type="button"
                      className="tv-btn secondary"
                      style={{ padding: '4px 10px', fontSize: '11px', height: 'auto' }}
                      onClick={() => {
                        navigator.clipboard?.writeText('01614703406');
                        showOsd(t.copiedTitle, `01614703406 ${t.nagodBkashNote}`);
                      }}
                    >
                      <Copy size={12} /> {t.copyBtn}
                    </button>
                  </div>
                </div>

                <div className="account-stats-grid">
                  <div className="account-stat-box">
                    <Heart size={18} color="#f43f5e" />
                    <div>
                      <b>{favorites.length}</b>
                      <small>{t.favChannels}</small>
                    </div>
                  </div>
                  <div className="account-stat-box">
                    <Tv size={18} color="#38bdf8" />
                    <div>
                      <b>{channels.length}</b>
                      <small>{t.totalChannels}</small>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
                  <button
                    className="tv-btn secondary"
                    style={{ flex: 1, justifyContent: 'center', color: '#f87171', borderColor: 'rgba(248, 113, 113, 0.35)' }}
                    onClick={handleAccountLogout}
                  >
                    <LogOut size={16} /> {t.logoutBtn}
                  </button>
                  <button
                    className="tv-btn primary"
                    style={{ flex: 1, justifyContent: 'center' }}
                    onClick={() => setShowAccountModal(false)}
                  >
                    {t.okBtn}
                  </button>
                </div>
              </div>
            ) : signupResult ? (
              <div style={{ background: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(74, 222, 128, 0.35)', borderRadius: '14px', padding: '20px', textAlign: 'center' }}>
                <div style={{ fontSize: '36px', marginBottom: '8px' }}>✅</div>
                <h3 style={{ margin: '0 0 6px', color: '#4ade80', fontSize: '18px' }}>
                  {t.codeSentTitle}
                </h3>
                <p style={{ margin: '0 0 14px', color: '#cbd5e1', fontSize: '13px', lineHeight: 1.5 }}>
                  <strong>{signupResult.name}</strong> — {t.codeSentDesc}
                </p>

                <div style={{ background: 'rgba(30, 41, 59, 0.9)', borderRadius: '10px', padding: '10px 12px', fontSize: '12px', color: '#93c5fd', textAlign: 'left', marginBottom: '14px', display: 'grid', gap: '4px' }}>
                  <div>{t.emailLabelShort} <strong>{signupResult.email}</strong> ✓</div>
                  <div>{t.phoneSmsLabel} <strong>{signupResult.phone}</strong> ✓</div>
                </div>

                <div style={{ background: '#0b1120', border: '1px dashed #38bdf8', borderRadius: '12px', padding: '14px', marginBottom: '16px' }}>
                  <div style={{ fontSize: '11px', color: '#94a3b8', letterSpacing: '1px', marginBottom: '4px' }}>{t.yourCodeLabel}</div>
                  <div style={{ fontSize: '26px', fontWeight: 800, color: '#38bdf8', letterSpacing: '3px' }}>
                    {signupResult.activationCode}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                  <button
                    type="button"
                    className="tv-btn secondary"
                    style={{ flex: 1, justifyContent: 'center' }}
                    onClick={() => {
                      navigator.clipboard?.writeText(signupResult.activationCode);
                      showOsd(t.copiedTitle, signupResult.activationCode);
                    }}
                  >
                    <Copy size={15} /> {t.btnCopyCode}
                  </button>
                  <button
                    type="button"
                    className="tv-btn primary"
                    style={{ flex: 1, justifyContent: 'center' }}
                    onClick={() => {
                      setAuthIdentifier(signupResult.phone);
                      setAuthActivationCode(signupResult.activationCode);
                      setSignupResult(null);
                      setAuthTab('login');
                    }}
                  >
                    <LogIn size={15} /> {t.btnLoginWithCode}
                  </button>
                </div>
              </div>
            ) : (
              <div>
                {/* Login / Sign Up Tab Switcher */}
                <div className="auth-tabs">
                  <button
                    type="button"
                    className={`auth-tab-btn ${authTab === 'login' ? 'active' : ''}`}
                    onClick={() => { setAuthTab('login'); setAuthError(''); }}
                  >
                    <LogIn size={15} /> {t.tabLogin}
                  </button>
                  <button
                    type="button"
                    className={`auth-tab-btn ${authTab === 'signup' ? 'active' : ''}`}
                    onClick={() => { setAuthTab('signup'); setAuthError(''); }}
                  >
                    <UserPlus size={15} /> {t.tabSignup}
                  </button>
                </div>

                {authError && (
                  <div className="auth-error-banner">
                    ⚠️ {authError}
                  </div>
                )}

                {authTab === 'login' ? (
                  <form
                    onSubmit={handleAccountLogin}
                    style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '14px' }}
                  >
                    <div className="auth-input-group">
                      <label>{t.labelEmailOrPhone}</label>
                      <div className="auth-input-wrap">
                        <Mail size={16} className="auth-input-icon" />
                        <input
                          type="text"
                          placeholder=""
                          value={authIdentifier}
                          onChange={e => setAuthIdentifier(e.target.value)}
                          autoFocus
                        />
                      </div>
                    </div>

                    <div className="auth-input-group">
                      <label>{t.labelActivationCode}</label>
                      <div className="auth-input-wrap">
                        <Lock size={16} className="auth-input-icon" />
                        <input
                          type="text"
                          placeholder=""
                          value={authActivationCode}
                          onChange={e => setAuthActivationCode(e.target.value.toUpperCase())}
                          style={{ textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 700 }}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={authSending}
                      className="tv-btn primary"
                      style={{ width: '100%', height: '44px', justifyContent: 'center', marginTop: '6px', fontSize: '14px', fontWeight: 700 }}
                    >
                      {authSending ? t.btnVerifying : t.btnLoginSubmit}
                    </button>
                  </form>
                ) : (
                  <form
                    onSubmit={handleAccountSignup}
                    style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '14px', maxHeight: '62vh', overflowY: 'auto', paddingRight: '2px' }}
                  >
                    <div className="auth-input-group">
                      <label>{t.labelFullName}</label>
                      <div className="auth-input-wrap">
                        <User size={16} className="auth-input-icon" />
                        <input
                          type="text"
                          placeholder=""
                          value={authName}
                          onChange={e => setAuthName(e.target.value)}
                          required
                          autoFocus
                        />
                      </div>
                    </div>

                    <div className="auth-input-group">
                      <label>{t.labelEmail}</label>
                      <div className="auth-input-wrap">
                        <Mail size={16} className="auth-input-icon" />
                        <input
                          type="email"
                          placeholder=""
                          value={authEmail}
                          onChange={e => setAuthEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="auth-input-group">
                      <label>{t.labelPhone}</label>
                      <div className="auth-input-wrap">
                        <Smartphone size={16} className="auth-input-icon" />
                        <input
                          type="tel"
                          placeholder=""
                          value={authPhone}
                          onChange={e => setAuthPhone(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="auth-input-group">
                      <label>{t.labelAddress}</label>
                      <div className="auth-input-wrap">
                        <Home size={16} className="auth-input-icon" />
                        <input
                          type="text"
                          placeholder=""
                          value={authAddress}
                          onChange={e => setAuthAddress(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={authSending}
                      className="tv-btn primary"
                      style={{ width: '100%', height: '44px', justifyContent: 'center', marginTop: '6px', fontSize: '14px', fontWeight: 700 }}
                    >
                      {authSending ? t.btnSendingCode : t.btnSignupSubmit}
                    </button>
                  </form>
                )}

                <div className="auth-divider">
                  <span>অথবা</span>
                </div>

                <button
                  type="button"
                  className="tv-btn secondary"
                  style={{ width: '100%', height: '42px', justifyContent: 'center', gap: '10px' }}
                  onClick={() => {
                    setShowAccountModal(false);
                    setShowGoogleModal(true);
                  }}
                >
                  <GoogleGIcon size={18} />
                  <span>Google অ্যাকাউন্ট দিয়ে কানেক্ট করুন</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* GOOGLE ACCOUNT AUTHENTICATION MODAL */}
      {showGoogleModal && (
        <div className="tv-modal-backdrop" onClick={() => setShowGoogleModal(false)}>
          <div className="tv-modal" style={{ maxWidth: '480px' }} onClick={e => e.stopPropagation()}>
            <div className="tv-modal-head" style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <GoogleGIcon size={26} />
                <h2 style={{ fontSize: '20px', margin: 0 }}>Google Play Account</h2>
              </div>
              <button className="tv-round-btn" onClick={() => setShowGoogleModal(false)}>
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <p style={{ color: '#94a3b8', fontSize: '13px', margin: 0, lineHeight: 1.6 }}>
                Google Play Store, YouTube, Netflix সহ সকল ওটিটি প্ল্যাটফর্মে সাইন ইন ও পারসিস্টেন্ট সেশন ধরে রাখতে আপনার গুগল অ্যাকাউন্ট যুক্ত করুন।
              </p>

              {googleUser ? (
                <div style={{ background: '#131d33', border: '1px solid #283963', borderRadius: '16px', padding: '18px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                    <div className="tv-google-avatar" style={{ width: '44px', height: '44px', fontSize: '20px' }}>
                      {googleUser.name ? googleUser.name.charAt(0).toUpperCase() : 'G'}
                    </div>
                    <div>
                      <b style={{ color: '#fff', fontSize: '16px', display: 'block' }}>{googleUser.name}</b>
                      <small style={{ color: '#60a5fa', fontSize: '12px' }}>{googleUser.email}</small>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      className="tv-btn secondary"
                      style={{ flex: 1, color: '#ef4444' }}
                      onClick={handleGoogleLogout}
                    >
                      সাইন আউট করুন
                    </button>
                    <button
                      className="tv-btn primary"
                      style={{ flex: 1 }}
                      onClick={() => setShowGoogleModal(false)}
                    >
                      ঠিক আছে
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <button
                    className="tv-google-login-btn"
                    style={{ width: '100%', justifyContent: 'center', height: '44px', fontSize: '13.5px' }}
                    onClick={() => {
                      if (window.sazibApi?.openGoogleLogin) {
                        window.sazibApi.openGoogleLogin();
                      } else {
                        window.open('https://accounts.google.com/signin', '_blank');
                      }
                      showOsd('গুগল লগইন উইন্ডো ওপেন হয়েছে', 'ব্রাউজার উইন্ডো থেকে সাইন ইন করুন');
                    }}
                  >
                    <GoogleGIcon size={20} />
                    <span>অফিসিয়াল গুগল লগইন উইন্ডো খুলুন</span>
                  </button>

                  <div style={{ textAlign: 'center', color: '#64748b', fontSize: '11px', margin: '2px 0' }}>
                    — অথবা আপনার গুগল প্রোফাইল তথ্য দিন —
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '11.5px', color: '#cbd5e1', marginBottom: '6px' }}>
                      গুগল ইমেইল (Gmail)
                    </label>
                    <input
                      style={{ width: '100%', height: '40px', background: '#0a0f1d', border: '1px solid #2b3a62', borderRadius: '10px', color: '#fff', padding: '0 12px', fontSize: '13px' }}
                      placeholder="example@gmail.com"
                      value={googleInputEmail}
                      onChange={e => setGoogleInputEmail(e.target.value)}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '11.5px', color: '#cbd5e1', marginBottom: '6px' }}>
                      আপনার নাম
                    </label>
                    <input
                      style={{ width: '100%', height: '40px', background: '#0a0f1d', border: '1px solid #2b3a62', borderRadius: '10px', color: '#fff', padding: '0 12px', fontSize: '13px' }}
                      placeholder="Sazib"
                      value={googleInputName}
                      onChange={e => setGoogleInputName(e.target.value)}
                    />
                  </div>

                  <button
                    className="tv-btn primary"
                    style={{ width: '100%', height: '42px', marginTop: '6px' }}
                    onClick={handleSaveGoogleUser}
                  >
                    ✓ অ্যাকাউন্ট সেভ ও কানেক্ট করুন
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* WIRELESS SMART MOBILE REMOTE MODAL */}
      {showMobileConnect && (
        <div className="tv-modal-backdrop" onClick={() => setShowMobileConnect(false)}>
          <div className="tv-modal tv-mobile-modal" onClick={e => e.stopPropagation()}>
            <div className="tv-modal-head">
              <div>
                <span className="tv-badge-pill neon">TOFUN WIRELESS REMOTE</span>
                <h2>📱 Connect Smartphone as TV Remote</h2>
              </div>
              <button className="tv-round-btn" onClick={() => setShowMobileConnect(false)}>
                <X size={18} />
              </button>
            </div>

            <div className="mobile-connect-body">
              <div className="mobile-qr-card">
                <img
                  src={qrCodeDataUrl || `https://api.qrserver.com/v1/create-qr-code/?size=340x340&data=${encodeURIComponent(mobileInfo.url)}`}
                  alt="Scan QR Code"
                  className="mobile-qr-img"
                  onError={(e) => {
                    e.currentTarget.src = `https://api.qrserver.com/v1/create-qr-code/?size=340x340&data=${encodeURIComponent(mobileInfo.url)}`;
                  }}
                />
                <div className="mobile-qr-hint">
                  <span className="live-pill-dot"></span> Scan with Phone Camera
                </div>
              </div>

              <div className="mobile-instructions">
                <h3>সহজ ২টি ধাপে মোবাইল কানেক্ট করুন:</h3>
                <ol className="mobile-steps">
                  <li>
                    নিশ্চিত করুন আপনার মোবাইল ফোন এবং এই কম্পিউটারটি <b>একই Wi-Fi নেটওয়ার্কে</b> সংযুক্ত আছে।
                  </li>
                  <li>
                    ফোনের ক্যামেরা বা কিউআর কোড স্ক্যানার দিয়ে ওপরের <b>QR Code-টি স্ক্যান করুন</b> অথবা নিচের লিংকটি মোবাইলের ব্রাউজারে টাইপ করুন:
                  </li>
                </ol>

                <div className="mobile-url-box">
                  <code>{mobileInfo.url}</code>
                  <button className="tv-btn secondary copy-btn" onClick={copyMobileUrl}>
                    {copied ? <Check size={14} color="#4cd98b" /> : <Copy size={14} />}
                    <span>{copied ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>

                <div className="mobile-feature-pills">
                  <span>🎮 Virtual D-Pad Controller</span>
                  <span>📺 Instant Channel Cast</span>
                  <span>🔊 Volume & Fullscreen</span>
                  <span>⚡ Zero Latency Wireless</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADD CHANNELS & SETTINGS MODAL */}
      {showAdd && (
        <div className="tv-modal-backdrop" onClick={() => setShowAdd(false)}>
          <div className="tv-modal" onClick={e => e.stopPropagation()}>
            <div className="tv-modal-head">
              <div>
                <span className="tv-badge-pill">{t.settingsBadge} • {activeCountryObj.flag} {activeCountryObj.code}</span>
                <h2>{t.settingsTitle}</h2>
              </div>
              <button className="tv-round-btn" onClick={() => setShowAdd(false)}>
                <X size={18} />
              </button>
            </div>

            {/* Language & Country Setup Box */}
            <div className="tv-preset-box lang-country-box">
              <div className="tv-preset-title" style={{ color: '#4ade80' }}>
                <Globe2 size={15} /> {t.langCountryTitle}
              </div>

              <div className="lang-country-grid">
                <div className="lang-country-field">
                  <label>{t.selectCountry}</label>
                  <select
                    className="lang-country-select"
                    value={appCountry}
                    onChange={(e) => {
                      const code = e.target.value;
                      setAppCountry(code);
                      try { localStorage.setItem('sazib_tv_country', code); } catch {}
                      const found = APP_COUNTRIES.find(c => c.code === code);
                      showOsd(`${found?.flag || '🌍'} ${t.countryChangedTitle}`, found?.names[appLanguage] || code);
                    }}
                  >
                    {APP_COUNTRIES.map(c => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.names[appLanguage]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lang-country-field">
                  <label>{t.selectLanguage}</label>
                  <div className="lang-pills-row">
                    {APP_LANGUAGES.map(lang => (
                      <button
                        key={lang.code}
                        type="button"
                        className={`lang-pill-btn ${appLanguage === lang.code ? 'active' : ''}`}
                        onClick={() => {
                          setAppLanguage(lang.code);
                          try { localStorage.setItem('sazib_tv_language', lang.code); } catch {}
                          const nextCountry = activeCountryObj.names[lang.code];
                          showOsd(`${lang.flag} ${lang.names[lang.code]}`, `${activeCountryObj.flag} ${nextCountry}`);
                        }}
                      >
                        <span>{lang.flag}</span>
                        <span>{lang.names[appLanguage]}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Device & Display Layout Box (Auto-Detect Only) */}
            <div className="tv-preset-box" style={{ background: '#111b33', borderColor: '#38bdf8' }}>
              <div className="tv-preset-title" style={{ color: '#38bdf8' }}>
                <Monitor size={15} /> {t.deviceLayoutTitle}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginTop: '10px' }}>
                <button
                  className="tv-btn primary"
                  onClick={() => { device.updateDeviceMode('auto'); showOsd(t.devAuto, `${t.autoDetectedLabel} ${detectedDeviceLabel}`); }}
                  style={{ fontSize: '13px', justifyContent: 'center', height: '40px', padding: '0 18px' }}
                >
                  <Sparkles size={15} /> {t.devAuto}
                </button>
                <span style={{ fontSize: '12.5px', color: '#93c5fd', fontWeight: 600 }}>
                  {t.autoDetectedLabel} <strong style={{ color: '#ffffff' }}>{detectedDeviceLabel}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <nav className="mobile-bottom-nav">
        <button
          className={`mob-nav-item ${!active && !activeCategoryRail && !showPlayStoreHub && !showAdd && !showMobileConnect ? 'active' : ''}`}
          onClick={homeSpatial}
        >
          <Home size={20} />
          <span>{t.home}</span>
        </button>
        <button
          className={`mob-nav-item ${active || activeCategoryRail === 'rail-bd' ? 'active' : ''}`}
          onClick={() => {
            if (active) {
              setShowQuickDrawer(true);
            } else {
              setActiveCategoryRail('rail-bd');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              showOsd(t.liveTvGridTitle, t.liveTvGridDesc);
            }
          }}
        >
          <Tv size={20} />
          <span>{t.tv}</span>
        </button>
        {isDesktopApp && (
          <button
            className={`mob-nav-item ${showPlayStoreHub || activeOtt || activeCategoryRail === 'rail-widgets' ? 'active' : ''}`}
            onClick={() => {
              setActiveCategoryRail('rail-widgets');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              showOsd(t.ottGridTitle, t.ottGridDesc);
            }}
          >
            <Grid size={20} />
            <span>{t.ott}</span>
          </button>
        )}
        <button
          className={`mob-nav-item ${showAdd ? 'active' : ''}`}
          onClick={() => setShowAdd(true)}
        >
          <Settings size={20} />
          <span>{t.settings}</span>
        </button>
      </nav>

      {/* VIRTUAL AIR MOUSE CURSOR */}
      {virtualCursor.visible && (
        <div
          className={`tv-virtual-air-mouse ${virtualCursor.isClicking ? 'clicking' : ''}`}
          style={{ left: `${virtualCursor.x}px`, top: `${virtualCursor.y}px` }}
        >
          <div className="air-mouse-pointer">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="#3b82f6" stroke="#ffffff" strokeWidth="2">
              <path d="M3 3l7 18 3-7 7-3L3 3z" />
            </svg>
          </div>
          {virtualCursor.isClicking && <div className="air-mouse-ripple"></div>}
        </div>
      )}
    </div>
  );
}

// LEANBACK LEFT RAIL BUTTON COMPONENT
function LeanbackRailButton({
  id,
  label,
  seeAllText,
  icon,
  badge,
  iconClass,
  isFocused,
  onFocus,
  onClick
}: {
  id: string;
  label: string;
  seeAllText?: string;
  icon: React.ReactNode;
  badge?: string;
  iconClass: string;
  isFocused: boolean;
  onFocus: () => void;
  onClick: () => void;
}) {
  return (
    <button
      id={id}
      type="button"
      className={`row-rail-btn ${isFocused ? 'focused' : ''}`}
      data-see-all={seeAllText || 'See All ›'}
      onMouseEnter={onFocus}
      onClick={onClick}
      title={`${label} - Click to navigate or browse`}
    >
      <div className={`rail-icon ${iconClass}`}>
        {icon}
      </div>
      <span className="rail-label">{label}</span>
      {badge && <span className="rail-badge">{badge}</span>}
    </button>
  );
}

// LEANBACK APP CARD COMPONENT (Matches Netflix focus & Chorki, Toffee, etc.)
function LeanbackAppCard({
  app,
  isFocused,
  onFocus,
  onClick
}: {
  app: TVApp;
  isFocused: boolean;
  onFocus: () => void;
  onClick: () => void;
}) {
  return (
    <div
      id={app.id}
      className={`leanback-app-wrapper ${isFocused ? 'focused' : ''}`}
      onMouseEnter={onFocus}
      onClick={onClick}
    >
      <div
        className="leanback-app-card"
        style={{
          background: app.bgColor || '#141d33',
          color: app.textColor || '#ffffff'
        }}
      >
        {app.id === 'app-playstore' ? (
          <div className="playstore-content">
            <PlayStoreIcon size={34} />
            <div className="playstore-text">
              <b>Google Play</b>
              <small>STORE</small>
            </div>
          </div>
        ) : app.id === 'app-netflix' ? (
          <div className="netflix-text">NETFLIX</div>
        ) : app.id === 'app-chorki' ? (
          <div className="chorki-text">
            <span>CH</span>
            <span className="chorki-play">▶</span>
            <span>RKI</span>
          </div>
        ) : app.id === 'app-toffee' ? (
          <div className="toffee-content">
            <span className="toffee-wing">🪽</span>
            <span className="toffee-text">TOFFEE</span>
          </div>
        ) : app.id === 'app-fastcast' ? (
          <div className="fastcast-content">
            <Cast size={24} />
            <span>FastCast</span>
          </div>
        ) : app.id === 'app-player' ? (
          <div className="player-app-content">
            <div className="play-triangle">▶</div>
            <span>Player</span>
          </div>
        ) : app.id === 'app-prime' ? (
          <div className="prime-text">prime video</div>
        ) : app.id === 'app-youtube' ? (
          <div className="youtube-content">
            <span className="yt-badge">▶</span>
            <span className="yt-text">YouTube</span>
          </div>
        ) : app.id === 'app-disney' ? (
          <div className="disney-content">
            <span className="disney-text">Disney+</span>
            <span className="hotstar-text">hotstar</span>
          </div>
        ) : app.id === 'app-sonyliv' ? (
          <div className="sonyliv-content">
            <span className="sony-title">SONY</span>
            <span className="liv-pill">LIV</span>
          </div>
        ) : app.id === 'app-crunchyroll' ? (
          <div className="crunchyroll-content">
            <span className="cr-spiral">🌀</span>
            <span className="cr-name">crunchyroll</span>
          </div>
        ) : app.id === 'app-appletv' ? (
          <div className="appletv-content">
            <span className="apple-logo-txt">tv+</span>
          </div>
        ) : app.id === 'app-spotify' ? (
          <div className="spotify-content">
            <div className="spotify-bubble"><Music size={22} color="#1db954" /></div>
            <span className="spotify-text">Spotify</span>
          </div>
        ) : app.id === 'app-hoichoi' ? (
          <div className="hoichoi-content">
            <span className="hoichoi-text">hoi!choi</span>
          </div>
        ) : app.id === 'app-bongo' ? (
          <div className="bongo-content">
            <span className="bongo-circle">B</span>
            <span className="bongo-text">BONGO</span>
          </div>
        ) : app.id === 'app-bioscope' ? (
          <div className="bioscope-content">
            <Tv size={24} color="#00a8ff" />
            <span className="bioscope-text">bioscope</span>
          </div>
        ) : app.id === 'app-zee5' ? (
          <div className="zee5-content">
            <span className="zee5-box">ZEE5</span>
          </div>
        ) : app.id === 'app-iscreen' ? (
          <div className="iscreen-content">
            <span className="iscreen-i">i</span>
            <span className="iscreen-text">Screen</span>
          </div>
        ) : app.id === 'app-tvweb' ? (
          <div className="tvweb-content">
            <Globe2 size={24} color="#0284c7" />
            <div>
              <b>TVWeb</b>
              <small>Browser for TV</small>
            </div>
          </div>
        ) : app.id === 'app-accuweather' ? (
          <div className="accu-content">
            <div className="sun-icon">☀️</div>
            <div>
              <b>AccuWeather</b>
              <small>SUPERIOR ACCURACY</small>
            </div>
          </div>
        ) : app.id === 'app-tsports' ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 900, fontSize: '18px', letterSpacing: '1px' }}>
            <Trophy size={20} color="#ffffff" />
            <span style={{ color: '#ffffff' }}>T SPORTS</span>
          </div>
        ) : app.id === 'app-vlc' ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '18px' }}>
            <span style={{ fontSize: '24px' }}>🟠</span>
            <span>VLC</span>
          </div>
        ) : app.id === 'app-mxplayer' ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 900, fontSize: '16px' }}>
            <Play size={18} fill="#ffffff" />
            <span>MX PLAYER</span>
          </div>
        ) : app.id === 'app-kodi' ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 900, fontSize: '19px', letterSpacing: '2px' }}>
            <span>KODI</span>
          </div>
        ) : app.id === 'app-jiocinema' ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 900, fontSize: '17px' }}>
            <span style={{ color: '#ec4899' }}>Jio</span>
            <span>Cinema</span>
          </div>
        ) : app.id === 'app-ytmusic' ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, fontSize: '16px' }}>
            <Music size={18} color="#ff0000" />
            <span>Music</span>
          </div>
        ) : (
          <div className="app-generic">
            {app.logo ? (
              <img src={app.logo} alt="" style={{ width: '28px', height: '28px', objectFit: 'contain' }} onError={e => (e.currentTarget.style.display = 'none')} />
            ) : (
              <Play size={20} />
            )}
            <b>{app.name}</b>
          </div>
        )}
      </div>

      {/* Android TV signature focus label underneath */}
      <span className="app-focus-label">{app.name}</span>
    </div>
  );
}

// LEANBACK CHANNEL CARD COMPONENT (Matches the Blue & Gradient "TV" Cards in User's Screenshot)
function LeanbackChannelCard({
  channel,
  isFocused,
  isFav,
  onPlay,
  onFocus,
  onFav,
  onDelete
}: {
  channel: Channel;
  isFocused: boolean;
  isFav: boolean;
  onPlay: () => void;
  onFocus: () => void;
  onFav: () => void;
  onDelete: () => void;
}) {
  return (
    <div
      id={channel.id}
      className={`leanback-channel-wrapper ${isFocused ? 'focused' : ''}`}
      onMouseEnter={() => {
        onFocus();
        prewarmStreamUrl(channel.url);
      }}
      onTouchStart={() => prewarmStreamUrl(channel.url)}
      onClick={onPlay}
    >
      <div className="leanback-channel-card">
        {/* Authentic Channel Logo or Android TV Screen Symbol */}
        {channel.logo ? (
          <img
            src={channel.logo}
            alt={channel.name}
            className="channel-img-logo"
            onError={e => {
              e.currentTarget.style.display = 'none';
              const next = e.currentTarget.nextElementSibling as HTMLElement;
              if (next) next.style.display = 'flex';
            }}
          />
        ) : null}

        {/* Fallback TV icon with modern gradient */}
        <div className="channel-tv-fallback" style={{ display: channel.logo ? 'none' : 'flex' }}>
          <div className="tv-screen-box">
            <span>TV</span>
          </div>
        </div>

        {/* Live Broadcast Badge */}
        <span className="leanback-live-pill">LIVE</span>

        {/* Quick Favorite Star Button */}
        <button
          className={`card-fav-star ${isFav ? 'starred' : ''}`}
          onClick={e => { e.stopPropagation(); onFav(); }}
          title={isFav ? 'Unfavorite' : 'Favorite'}
        >
          <Star size={14} fill={isFav ? '#ffb703' : 'none'} color={isFav ? '#ffb703' : '#ffffff'} />
        </button>
      </div>

      {/* Focus Label Underneath */}
      <span className="channel-focus-label" title={channel.name}>
        {channel.name}
      </span>
    </div>
  );
}
