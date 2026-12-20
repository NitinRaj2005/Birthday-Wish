# A Day for Akanksha

## Run locally

```sh
npm install
npm run dev
```

## Add birthday music

Place an MP3 at `public/music/birthday-song.mp3`. The floating player checks
for the file and only starts playback after a click. To use a different local
path, set `VITE_BIRTHDAY_MUSIC` in a `.env` file, for example:

```env
VITE_BIRTHDAY_MUSIC=/music/your-song.mp3
```

Files in `public/` are served from the site root. The personal photos in
`photos/` are included automatically in the memories gallery.
