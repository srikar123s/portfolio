# Optional 4K video delivery

Open the local candidate and choose **4K video** in Graphics quality. The selection is saved for the browser tab's session. Auto uses the standard editions. [Local Journey](http://127.0.0.1:4188/journey)

The four source clips are 1280 × 720 at 24 fps. Silent H.264 delivery at 3840 × 2160 uses Lanczos resampling from those sources. Upscaling adds pixels and can improve scaling on larger displays. It cannot recover fine detail absent from the originals. The three campus clips use the previous corner cleanup and the approved trims. All four clips play silently and repeat while their scenes are active, including the portrait. The portrait keeps its position when it leaves the viewport and respects a manual pause on return.

| Clip | 4K bytes |
| --- | ---: |
| Portrait | 15,999,459 |
| Akshara | 13,758,796 |
| Happy Valley | 9,147,049 |
| VIT | 12,947,046 |

The files load individually as their scenes arrive. If the 4K source is unavailable, playback tries the existing standard video, with the photo as the final fallback. Reduced motion and Work use no video even after 4K has been selected. Native phone and Safari playback at this resolution still need a physical-device check.

Chrome confirmed 3840 × 2160 decode and measured the playhead crossing the end of all four 4K clips. The test also checks Auto autoplay and looping on an emulated phone and the standard-video fallback when the 4K requests are blocked. [Verification log](../../.tmp-phase15b/4k-media/verify.json) · [Encoder script](encode-4k.ps1) · [Browser test](verify-4k.cjs)

