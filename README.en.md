<p align="center"><img src="img/banner.jpg" alt="Shadow Moses web: the codec on 140.85"></p>

# Shadow Moses web

The 1998 PlayStation stealth classic, rebuilt for the browser: on PC, with a gamepad or with a VR headset. There's an Android app too.
You play it with **your own discs** (USA version): the installer converts them on your PC.

<p align="center"><b>◀ 140.85 ▶</b> · <a href="https://mgs.ravenlight.net/">mgs.ravenlight.net</a> · <a href="README.md">Versión en castellano</a></p>

> **Fan project, non-profit.** It includes no game files and downloads nothing: it only uses the disc files you choose.
> Metal Gear Solid is a trademark of Konami. This project is not affiliated with Konami.

<table>
<tr>
<td width="50%"><img src="img/cap_muelle.png" alt="The dock, with the radar and the game credits"><br><sub>The dock, with the radar and the game credits</sub></td>
<td width="50%"><img src="img/cap_codec_vr.png" alt="The codec in VR"><br><sub>The codec, in a VR headset</sub></td>
</tr>
</table>

## What's new

- **v2.12:** UNUSED adds the codec calls, voices and music the game never uses, to listen to them; the original KEY CONFIG from the VR disc; RECORD CUTSCENES also in the headset; the playable Ninja with the original controls and sounds; the Integral sound effects; the STAFF kanji; the phone data file whole or in parts (the game asks for disc 2 when needed); the game on iPhone (Safari, Add to Home Screen) and an unsigned iPhone app ([how to sign it](ios/FIRMAR_E_INSTALAR.md)); Snake's groans and guard hits like the original, and fixes.
- **v2.11:** all 300 VR disc missions (NINJA played as the Ninja, MYSTERY and PHOTOGRAPH), its title, MOVIE and OPTION; NEW GAME asks ORIGINAL or INTEGRAL, with the Integral scripts, the Alternate Round and STAFF; text and voices in English, Spanish, German, Italian and Japanese, chosen separately; the BRIEFING; cutscene gallery, music, original/enhanced comparison, 8K photos, developer room and EVERYTHING UNLOCKED; in the headset, two-handed weapons and cutscenes through Snake's eyes; optical camouflage like the original and many fixes.
- **v2.10:** level claymores no longer exist twice and their damage follows the original; the camera, gas mask, goggles and PSG1 scope use their drawings from the game; chaff jams the radar and the O2 bar shows; Options adds BRIGHTNESS, CONTRAST, COLOR and POLYGONS; new SPECIAL menu with the photo album, ghost photos and PREVIOUS OPERATIONS, and the tuxedo game. With the Integral disc, also Very Easy with the MP5 and Meryl from the tuxedo round.
- **v2.9:** in first person, the cardboard box is seen from inside, through the hole from the original game, on PC and in the headset. It opens with its animation and has a soft edge. Around it is dark cardboard instead of the original black.
- **v2.8:** in the headset, the visible body now shows the legs and the feet no longer go through the floor. In menus, a shaky hand no longer takes the selection away from the stick, and B goes back to the previous menu. The menu shows only what works where you are, and the radar sits on the hand without the weapon, for left-handed players too. Just turning your head no longer triggers the gesture against Mantis. Your light choice is saved, and in OPTIONS the ray and the mouse pick the right row.
- **v2.7:** on PC, the game opens in its own window, with no bars or black window, and stops by itself when you close it. It still works offline.
- **v2.6:** fine tuning in the headset menu: Stinger margin, Mantis gesture time, Campbell help, punch strength, visible body and sight size. On PC you can also turn the gesture and the help off.
- **v2.5:** the Quest app is here: play with no PC and offline, with your data saved on the headset. Not yet tested on a real Quest.
- **v2.4:** Meryl has a findable frequency now: it is on the back of the case, on [the website](https://mgs.ravenlight.net/#estuche), and Campbell tells you if you stay stuck. On the headset, the sight window shows the goggles and the PSG1 sway, and the visible body follows your walking direction.
- **v2.3:** a new way to outsmart Psycho Mantis without a second controller: cross the controllers on the headset, turn the phone upside down, or switch controls on PC. The headset's seated mode and binoculars are fixed too.
- **v2.2:** the Linux and Mac package is here, not yet tested on a real Linux box or Mac. Installing with one disc and adding the second later no longer cuts the model catalog. On the headset, punches, walking and the radar follow your head even when the world is rotated.
- **v2.1:** on the headset, the Stinger now locks on in first person: it never did before, so the Hind couldn't be beaten that way. The sight also marks the Hind and REX. With the game camera and △, the missile leaves where you look.
- **v2.0:** sight window on the headset: the PSG1 and the binoculars now zoom, and you can look from inside the Nikita missile.
- **v1.9:** on the headset you can now endure the torture with the controllers: the buttons used to do nothing and the story stopped there. In body mode, the legs run with Snake's animation.
- **v1.8:** new headset options: Snake's hands, visible body and punching with your hand. The stick now steers the Nikita. Against Psycho Mantis with no second gamepad: a port 2 option, or switch your main hand mid-fight.
- **v1.7:** stealth suit with visible camouflage, red laser from the SOCOM, sight and target boxes on the Stinger and the Nikita. On the headset: night vision and thermal goggles, and items no longer show up twice.
- **v1.6:** the phone app now exports saves and photos: it asks where to store them.
- **v1.5:** the Android app arrives: play with no browser, no PC and no internet.
- **v1.3 and v1.4:** play over wifi from another device at home, on a secure connection with music and sound effects.
- **v1.2:** installer fix: with a double-click, the disc 2 window did not open.

## `TX-01` OPERATION: INSTALL

1. **Download the Release** (`MGSweb_v2.12.zip`, in [Releases](../../releases/latest)) and unzip it anywhere.
2. **Double-click `INSTALAR.cmd`.**
3. **Choose your discs**: the `.cue` (or `.bin`) of disc 1 and disc 2. They are converted on your PC and the game opens
   in your browser (`http://127.0.0.1:8123`). It takes 5 to 8 minutes; if it stops, open `INSTALAR.cmd` again and
   it resumes.

Next times: the **Metal Gear Solid web** shortcut on the Desktop (or `JUGAR.cmd`). The game opens in its
own window and stops by itself when you close it. It only serves your PC and needs no internet.

### Linux and Mac

Download the zip ending in `_Linux_Mac.zip`, unzip it and run `sh instalar.sh` in a terminal. After that, `sh jugar.sh`.
It uses what you have installed: Python 3.10 or newer, Node.js 18 or newer and FFmpeg with libx264. If something is
missing, the installer tells you which command to run. **It was tested by simulating Linux on a Windows PC, not yet on a
real Linux box or Mac:** if you try it, please tell us in an issue how it went.

## `TX-02` REQUIRED EQUIPMENT

- Windows 10 or 11, 64-bit, about 3 GB free. Nothing to install: Node, Python and FFmpeg are included.
- Your Metal Gear Solid PlayStation discs, **USA version** (SLUS-00594 and SLUS-00776), as `.bin/.cue`
  (or a 2352-byte-per-sector `.img`). A 2048-byte `.iso` won't work: it lacks the voices and videos.
- Without disc 2 you can play up to the disc change.
- Chrome or Edge. For VR: Meta Quest or Pico.

## `TX-03` VR HEADSET

- **From the PC:** Quest Link, Air Link or Virtual Desktop, with `http://127.0.0.1:8123` in Chrome or Edge.
- **With the headset browser over USB:** `CASCO_USB.cmd` (needs `adb` from Google's Android Platform Tools; it tells you how).

### Phone or another PC, over wifi

Open `JUGAR_EN_RED.cmd` on the PC and go to the address it shows from the other device. The PC has to stay on and on the same
network. The first time, the browser warns that the connection is not private, because your own PC makes the certificate: tap
"Advanced" and "Proceed". While that window is open, **anyone on that network can get in**: use it at home, not on public wifi.
It also works from the headset browser, though it has not been tested on a real headset yet.

### Phone app (Android)

1. Install the game on the PC and double-click `ARMAR_ARCHIVO_CELULAR.cmd`: it makes `MGSweb_datos.mgs`, about 1 GB, or
   **in parts** (`MGS_disco1.mgs` is enough to start; the game asks for disc 2 and the rest when needed).
2. Download `ShadowMoses_celular.apk` from [Releases](../../releases/latest) and install it. Android will ask for permission
   to install apps from outside the store.
3. Copy `MGSweb_datos.mgs` to the phone, open the app and choose it. After that it needs neither the PC nor the internet: the
   app has no internet permission.

The app has no game files. The `.mgs` file is your own data: please do not upload or share it. To export a save or a photo, the
app asks where to store it. It has no VR. It was tested on a virtual phone with Android 14, not on a real one yet: if you try it,
please tell us in an issue which phone you used and how it went.

### iPhone

- **Safari:** go to https://mgs.ravenlight.net/full, tap **Share > Add to Home Screen** and load your `.mgs` files from that icon. No VR.
- **Unsigned app:** `ShadowMoses_iphone_sin_firmar.ipa`, in [Releases](../../releases/latest). Each player signs it with AltStore,
  SideStore or Sideloadly: [ios/FIRMAR_E_INSTALAR.md](ios/FIRMAR_E_INSTALAR.md). With a free Apple account it expires after 7 days
  and there is a 3-app limit; with the paid one (USD 99 per year), it doesn't. Not yet tested on a real iPhone.

## `TX-04` CODEC: COMMON PROBLEMS

- **"Not the USA version"**: the USA version is required. Japanese, European and Integral are not supported yet.
- **"It is compressed"**: extract the `.7z`/`.zip` first and choose the `.cue`.
- **The conversion stopped**: open `INSTALAR.cmd` again; it resumes from the missing step.
- **Adding disc 2 later**: open `INSTALAR.cmd`, answer "N" (choose again) and pick both discs.

## `TX-05` CREDITS

FeniXVOID · Project Ravenlight.
Uses [three.js](https://threejs.org) (MIT), [Node.js](https://nodejs.org), [Python](https://python.org) with
[NumPy](https://numpy.org) and [Pillow](https://python-pillow.org), and [FFmpeg](https://ffmpeg.org) (GPL v3,
[source code](https://ffmpeg.org/download.html#get-sources)).
The converter's function and table names (`tools/names.txt`, `tools/tablas_ref.json`) come from the community work of
[FoxdieTeam/mgs_reversing](https://github.com/FoxdieTeam/mgs_reversing).

### Menu language

Choose **English** or **Español** on the camera selection screen. The in-game menu also has a **Menu language** button. Changing it returns to the title. The menu language is saved separately from **Text** and **Voice language**, which use the available disc data.
