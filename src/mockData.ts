import { User, Service, Booking } from './types';

export const INITIAL_SERVICES: Service[] = [
  {
    id: 'reels',
    name: 'Dynamic Reels',
    price: 250,
    description: 'High-paced social content captured exclusively on iPhone Pro, optimized for viral engagement and cinematic motion.',
    duration: '3 hours',
    icon: 'movie'
  },
  {
    id: 'portraits',
    name: 'Editorial Portraits',
    price: 400,
    description: 'Pristine studio or location portrait shoots utilizing advanced iPhone Apple ProRAW pipeline with calibrated lighting.',
    duration: '4 hours',
    icon: 'camera'
  },
  {
    id: 'events',
    name: 'Event Coverage',
    price: 850,
    description: 'Full day documentation of corporate or private events captured in 4K ProRes on mobile multi-iPhone setups.',
    duration: '8 hours',
    icon: 'event_available'
  }
];

export const INITIAL_CREATORS: User[] = [
  {
    id: 'julian',
    name: 'Julian V.',
    email: 'julian@wetheiclicks.com',
    role: 'creator',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYJ1dckQaHOPBrwfsWm4Ni3XNHmd8BwpYTibs1jD2_GxFlQbimcESnEyFIoEQbZMK3k55xUP_3xQ2zgbf4m1vYZsvfLQjdaCFlxw86G2QKwBPU05LiVcsmqqKB5WAciAQQ3FyOp3SqODQWK_W3xMm4Et9XQ_jBExL0vaU08Nk_mqGUgZLR__D0KkGpwXtwpNXOwZa2YoULoZk9NLPZSm7AfIxmL_B_Nkou_IM7hWmveMLoPZCBoaFC',
    specialty: 'Director & Cinematic Video',
    status: 'In Session',
    rating: 4.9,
    totalShoots: 142
  },
  {
    id: 'marcus',
    name: 'Marcus Thorne',
    email: 'marcus@wetheiclicks.com',
    role: 'creator',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDznVX1n7USvI6JbJJUdLAoPD416-lhnKS7NL3mc657fYPkB3nrmzO9pNOUqI2_yVWVk7c02X0N7NgGj0gLTrMAbRsBbNeEVXVaHHPOSGaTwB55KJVFREp_jLAxSG9UCIqCeYluXevpLT3c0mZH7bJZOPIGtAUPlTzh6giSlOfIy6qAlCgNH7GUCn7c1Y0XQjiGvOMgpRDzuTU-_w9no7aMFKy3Nne1RgcfPsJNcZX4h2c4D6JTuWxi',
    specialty: 'Senior Editorial Retouching',
    status: 'Available',
    rating: 4.8,
    totalShoots: 210
  },
  {
    id: 'elena',
    name: 'Elena Vance',
    email: 'elena@wetheiclicks.com',
    role: 'creator',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRQeEUmc_1coSI8qIq_mRPF69SiTh93yRoUPHK4aq5VQ42ZpvZRQbjDvO4IWcv-XrO0R9kze6eDCCTqYe8Rr-uwzirvHYnrEd9aCjsmJP2c3FGiF7w9u1nM1f16Xmyz68CR-J-b_rUCpa7MmLVMcSnyQsVxZtDNxwu7lHYCn7SDP5MWSkXns97ibdzlhmpW5vOqAsqXTQHN6Qg4u1gwt_wAryCdO1l5fzy6w6LA5fRCSI8CEtfvmMP',
    specialty: 'Photography & Retouch',
    status: 'Ready',
    rating: 4.9,
    totalShoots: 184
  },
  {
    id: 'sarah',
    name: 'Sarah Miller',
    email: 'sarah@wetheiclicks.com',
    role: 'creator',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDX_TbhXvaHhamAHi5UScpeVUuvVAnIpbcpm_ty5j3xjuRLHVZKxSJIku10IHuzJeA-hSiMcOiUCHIQimMSE5KNEoiuHCWeUW37HI3AxPvdPz-R2u4czj7woxNSlwzEGnyaCr5jXScdTJiFbi0Djy-AIgVyKwmPUyrdkKv4fnVM7kKlBLUXxdl_dL8TvTzUd9zBwwxLXrbShKTKVe1ln-Z4uktYAOFr3ZnNgpUfY57IKz9TAsyv05ye',
    specialty: 'Video & Colorist',
    status: 'In Session',
    rating: 4.7,
    totalShoots: 95
  },
  {
    id: 'jin',
    name: 'Jin Sakai',
    email: 'jin@wetheiclicks.com',
    role: 'creator',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBr5IUNnLGw8fpngkIQELc2f359XVnJ2RR64ncwl8PuY7QQ47enlHbO6oIZAKa8XByycJhZ5_MMkrvfUgZrPyMbZ4U-OXB6jcJGNoUQsGqw6LRMTIH5FCGd4KR0rw-JwzhLo3zDAJZFHIIMAbsu0luc5gR3oo0VNXpTZE2B_qeasPZYLyuUwm0F9S7kmpohyQBszIUiz1WyU8U8YkwDC8vTTreHCc9Hs39pAf3nILWi5cmvTTF5YyGS',
    specialty: 'Creative Director',
    status: 'O.O.O',
    rating: 5.0,
    totalShoots: 312
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'WTC-9821',
    clientName: 'Julian V.',
    clientAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIYauaBHrVqeEWzImOvRLkJ2-wIwfWY5JmXiHBCS-VaPidSiSEWvu76jdLwU1xTphnQK4DWXIqT-zS0hbms-vBYrmQpY1gl85HQas0nsIuu7oQ6xWn3SHAL60lrrahH333tG84n4A1dy0JcWRBqlZTtQYJgFdnn0xwWiaTEf6Q7bI1wzq_wEWSsfQawBJp6Qzn27Gg76B0Paq8dvZteoCJmKM165wtzllDvetszN0ns9Ecb_UuHLou',
    serviceId: 'portraits',
    serviceName: 'Portrait Session',
    date: 'Oct 14, 2026',
    time: '09:00 AM',
    location: 'Downtown District',
    status: 'assigned',
    assignedCreatorId: 'marcus',
    assignedCreatorName: 'Marcus Thorne',
    assignedCreatorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDznVX1n7USvI6JbJJUdLAoPD416-lhnKS7NL3mc657fYPkB3nrmzO9pNOUqI2_yVWVk7c02X0N7NgGj0gLTrMAbRsBbNeEVXVaHHPOSGaTwB55KJVFREp_jLAxSG9UCIqCeYluXevpLT3c0mZH7bJZOPIGtAUPlTzh6giSlOfIy6qAlCgNH7GUCn7c1Y0XQjiGvOMgpRDzuTU-_w9no7aMFKy3Nne1RgcfPsJNcZX4h2c4D6JTuWxi',
    amount: 450,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbrO6y5ozCcz-pGDq1IG9XLK6OCIHrJpzZqSGsTNUQCWjU4jbBZAy7szQ_lAsgG6xYW7m3dp-IKLnZTkC9zOAvSw1AyHw6yXwmnlmej0PblR8Cvcr2gfJgGr2nWdEMcz9NGSoz1iqsV-fMyLAHQZeWmyaj5wEM-XfyrMtO6Euhf9KnBWSckhKRqZs5JF0RaIoY9_l3oyzJ57FwQljFI6WDyhVhGVRs5MxCK0tCuniUNlxIGQcfFKKg',
    iso: 'iPhone 16 Pro Max',
    brief: 'High-contrast Apple ProRAW corporate headshots with sharp geometric shadows on concrete brutalist architectural elements.'
  },
  {
    id: 'WTC-9820',
    clientName: 'Elena Rossi',
    clientAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCv5eaxFP4vQNWYqGVQ8JykqULXCN0co-1WjGSmjba49awHZs3ooKuM0u6pLe0-gGXJuXEOylPRnjXvsksIxR-cPwVkXHGrHhf311Vmi79MYGNOY96HolaN15_kLpAtMJDE5bMGJMNGO9iQ82EksqjTiycPY3BwpDYX1plalwqfn253f40eU3ukfaL9Z8EpkE7EllAYNw9nDpq4y5sjSGP1YbtdD20DmCwQxe8CFOmuznmIcePtdXDK',
    serviceId: 'reels',
    serviceName: 'Retouching Lvl 3',
    date: 'Oct 14, 2026',
    time: '02:30 PM',
    location: 'Studio B',
    status: 'pending',
    amount: 1200,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdy5HduJTH3ezMw8BEFDj-20QDbzyHtuwUx_9CDp8QR10YihshmWANRS61SXe-Z6aOJPMcPVJbFkjUlPpeh8cG8u01UW_6PKEUU5iR_RyF3ctWeFPt4UW0J1n2GFb6YzS02zZjXyamXzHjkPtPVhUv7fcDrf1U7jyaWT5wkq5UpIVvLltNtZa-VdWmM5koV_5wRji0CFkKBVTeF1zdE6078hgfKIvSpFC287GyGaRo2kdhGvEffWah',
    iso: 'iPhone 4K ProRes',
    brief: 'Dynamic promo reels captured on iPhone, showcasing intricate mechanical details of custom luxury watches.'
  },
  {
    id: 'WTC-9819',
    clientName: 'Marc K.',
    clientAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6HRk1X0TN8_GeIm3pw2IbhKyWrUTzoTAyJD9qKaQgoTsZlH3Cb0pSF7dIRcMLET2MIaM9XSkuM25VRSdDpM1luY9ShGShvUpuIUpK9KadWgPfbeRbdqwqTmupEs0KzApGihiSway1nkrEqXYn_rowL_pa2muvFTPBteT48aZueFJjfF_ITcf_pOD2PnRI4yFYFElm8fNBFPnbYEX313AY2Me3IKsVivaCIHV26LQqDygAlYJrZYrF',
    serviceId: 'events',
    serviceName: 'Commercial Shoot',
    date: 'Oct 15, 2026',
    time: '10:00 AM',
    location: 'The Vault Studio',
    status: 'completed',
    assignedCreatorId: 'julian',
    assignedCreatorName: 'Julian V.',
    assignedCreatorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYJ1dckQaHOPBrwfsWm4Ni3XNHmd8BwpYTibs1jD2_GxFlQbimcESnEyFIoEQbZMK3k55xUP_3xQ2zgbf4m1vYZsvfLQjdaCFlxw86G2QKwBPU05LiVcsmqqKB5WAciAQQ3FyOp3SqODQWK_W3xMm4Et9XQ_jBExL0vaU08Nk_mqGUgZLR__D0KkGpwXtwpNXOwZa2YoULoZk9NLPZSm7AfIxmL_B_Nkou_IM7hWmveMLoPZCBoaFC',
    amount: 3500,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGo92g1D5-G4MNDvhfEDgIbmk1G6j62-q7eosYrpje1-5ecDwg_bVTY9b1rcnw_Ni_-Kp07ocDRIMHSo6EYqDu3TQd6cSLD2AjU_9GX2STZyrJlwubtr8ZNUPwvaP0AJvtOluC4b-uRimFOb_MG3i4Csfr7a0uSlU655VDTH0slQWIoeD06jnTYMSyjOuXSfeSnZnC2JY5wt3TYN3dEdFB1UwRrRJoU1uB7DYszrlGOTTgPoociR45',
    iso: 'iPhone ProRes RAW',
    brief: 'Multi-iPhone 16 Pro setup for high-speed tech summit keynote capture, synced with live dynamic digital lighting overlays.'
  },
  {
    id: 'WTC-9818',
    clientName: 'Studio Archi',
    clientAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYYIoe_WYDIl2EG1XCqcfnmsznp2oQ_n3f5ejcxylA5orOAqwkiHoGAqNCno18xiSQSIl-YI-CEgVY7jBWjszsBcYswrlqghwgGfkJlrszUfG4rUSmGDRSSwtna1430vKzNsoTJx2s9IJGOPJt4SqGPSJbtClOWqqbjRhSMjhr8VT4GFGmomova2BxUi6Wb9m2daMw8v_AFw6WZbcb6_hRSY15X7x0iucCYwWJxFL3rf9kEOJYfCgd',
    serviceId: 'portraits',
    serviceName: 'Arch-Vis Batch',
    date: 'Oct 15, 2026',
    time: '04:30 PM',
    location: 'Penthouse HQ',
    status: 'completed',
    assignedCreatorId: 'jin',
    assignedCreatorName: 'Jin Sakai',
    assignedCreatorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBr5IUNnLGw8fpngkIQELc2f359XVnJ2RR64ncwl8PuY7QQ47enlHbO6oIZAKa8XByycJhZ5_MMkrvfUgZrPyMbZ4U-OXB6jcJGNoUQsGqw6LRMTIH5FCGd4KR0rw-JwzhLo3zDAJZFHIIMAbsu0luc5gR3oo0VNXpTZE2B_qeasPZYLyuUwm0F9S7kmpohyQBszIUiz1WyU8U8YkwDC8vTTreHCc9Hs39pAf3nILWi5cmvTTF5YyGS',
    amount: 890,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCglQxsh5NS_WXtEFOCcyeE9C9cDHRBvHxFbK3KKXxC9Rn--ng6_6n7wpJwlwO-QgzIOhIWBmZTUy834LmdBGFt5OqVXJyBo11w2kodi4oDF-etZQohYauewCvDrES9i9xBgl8eFBscYOtAErJAhMvTzkIVva3JL68EZpnPJ_bv1lPnL_fjLAWOgGK6C-7tweSgdM3TfO2x-r0Ymxt3syvpg7OzqlxHcADOpfQBeI9aB-qsdtAB5n0O',
    iso: 'iPhone ProRAW 48MP',
    brief: 'Minimalist monochrome architectural photoshoot captured using wide lens on iPhone 16 Pro Max, highlighting dramatic shadows and neon accents.'
  }
];
