## ShaktiFlow Motivator

An energetic Next.js experience that crafts daily motivational drops for Sheryl’s yoga and fitness community. Messages are 10–20 words, English + Hinglish, and fall into six curated categories (fitness, yogic wisdom, affirmations, mindset, discipline, and body–mind–breath integration). Each set is instantly copy-ready for Telegram, WhatsApp, Arattai, or Twitter.

### Development

```bash
npm install
npm run dev
```

### Quality checks

```bash
npm run lint
npm run build
```

### Deployment

Deploy straight to Vercel:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-ec6adcbd
```

After deployment, verify the live site with:

```bash
curl https://agentic-ec6adcbd.vercel.app
```
