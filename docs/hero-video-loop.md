# Hero playlist loop

The second supplied clip (`public/assets/ogila-hero-02.mp4`) lasts 23.067 seconds. FFmpeg's black-frame detection identified a black tail beginning at 15.233 seconds and continuing to the end (about 7.8 seconds).

The hero now plays `ogila-hero-02-trimmed.mp4`, retaining the first 457 frames at 30 fps. The original file is preserved. The trimmed version keeps the 1080×1920 dimensions, contains no audio, and uses fast-start MP4 metadata. A repeat black-frame scan detected no black interval of 50 ms or longer.

To reproduce the trim:

```sh
ffmpeg -i public/assets/ogila-hero-02.mp4 -map 0:v:0 -vf "trim=end_frame=457,setpts=PTS-STARTPTS" -an -c:v libx264 -preset fast -crf 20 -pix_fmt yuv420p -movflags +faststart public/assets/ogila-hero-02-trimmed.mp4
```

With the production preview running, `node scripts/check-hero-loop.mjs` checks both playlist transitions, the second clip's last picture frame, muted playback, and the pause control at mobile and desktop widths.
