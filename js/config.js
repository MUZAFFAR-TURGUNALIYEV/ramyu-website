/* RAMYU — markaziy sozlamalar. Rasmlar, manzil, ijtimoiy tarmoqlar shu yerda almashtiriladi. */
const CFG = {
  // Logo: rasmiy logo tayyor bo'lganda faqat shu funksiyani almashtiring (masalan <img src="assets/logo.svg">)
  wordmark: () => '<span class="wm" aria-label="RAMYU">RAMYU</span>',
  fallback: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000"><defs><radialGradient id="g" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#681D27"/><stop offset="1" stop-color="#10100F"/></radialGradient></defs><rect width="800" height="1000" fill="url(#g)"/><text x="400" y="520" text-anchor="middle" font-size="90" fill="#C6AD83" opacity=".5" font-family="serif">RAMYU</text></svg>'),
  // Vaqtinchalik internet rasmlari (Unsplash). Haqiqiy fotosuratlar bilan almashtiring: faqat URL ni o'zgartiring.
  img: {
    hero:  'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1400&q=80', ramen1: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1400&q=80', ramen2: 'https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=1400&q=80', ramen3: 'https://images.unsplash.com/photo-1591814468924-caf88d1232e1?w=1400&q=80', ramen4: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=1400&q=80', ramen5: 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=1400&q=80',
    veg: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1400&q=80', room1: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=80', room2: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80', room3: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=80', story1: 'https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=1400&q=80', story2: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=80', story3: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1400&q=80'
  },
  location: { address: '[Manzil — keyinroq to\'ldiriladi]', hours: '[Ish vaqti — keyinroq]', phone: '[Telefon — keyinroq]', email: '[Email — keyinroq]' },
  social: [ { n: 'Instagram', u: '#' }, { n: 'Telegram', u: '#' }, { n: 'TikTok', u: '#' } ]
};
