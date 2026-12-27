// The phone app's service worker (T-696). vite.config.ts fills in the build stamp and this build's own files below and
// writes it out as sw.js. It keeps the app itself, so the app opens without waiting for the network, and never touches
// anything from elsewhere (Supabase: sign-in, chat, pictures — always the network). A new build waits until the page
// says to go on (its 更新があります), then takes over and the page reloads.
const CACHE = 'dcneo-mobile-my5xluw9'
const FILES = [...["./","./assets/index-vMRayVvl.js","./assets/FBXLoader-DThH6nHL.js","./assets/RoundedBoxGeometry-BwFGHKXY.js","./assets/changelog-BC99fX2H.js","./assets/three-vrm.module-Eq-EIGUU.js","./assets/three.core-D1W73RgX.js","./assets/three.module-CNqH2Zgh.js","./assets/tracking-B6lpkkFf.js","./assets/travel-fixtures-HY1qIFti.js","./assets/vision_bundle-BKl0yjLK.js","./assets/vrc-import-6Gp3mWCs.js","./assets/world-D6PtUdXL.js","./assets/worlds-CPSdYhb0.js","./assets/afterglow-kGGzR6_C.webp","./assets/astrolabe-OaboYQgX.webp","./assets/avatar-io-worker-CaBqvDdl.js","./assets/botany-D9fpq7hw.webp","./assets/campus-C42XtqN0.webp","./assets/cedar-CKzEuVyj.webp","./assets/celestial-u-y7Y4H7.webp","./assets/chew0-Clawxa8x.ogg","./assets/chew1-CvDY1Ct5.ogg","./assets/chew2-C4ze84UJ.ogg","./assets/dish0-ZQZWWArC.ogg","./assets/dish1-TPwiR8tj.ogg","./assets/dish2-Cv7ca8O_.ogg","./assets/garden-BrOp8wAg.webp","./assets/grass0-h29KD64u.ogg","./assets/grass1-8yVKpO7A.ogg","./assets/grass2-BA0BYApW.ogg","./assets/grid-DphXmLvM.wav","./assets/gtcrn-CEZja-vj.wasm","./assets/gym-0-BItxu2Wv.wav","./assets/gym-11-2aJQZFAt.wav","./assets/gym-12-BjtDsFFx.wav","./assets/gym-2-CNWATiK2.wav","./assets/gym-3-BkyMH6aB.wav","./assets/gym-4-CkCB8Eus.wav","./assets/gym-7-Ck2Ld-bB.wav","./assets/gym-store-0-DLE4CMvI.wav","./assets/gym-wc-m-0-DWTOy2EN.wav","./assets/gym-wc-w-0-BeIDL6NZ.wav","./assets/gym-yard-4-DDQTt5g7.wav","./assets/horizons-DVvUQ8Um.webp","./assets/index-CL5Y47SW.css","./assets/irradiance-C4uk2gxS.png","./assets/island-plants-BVfLpnR9.webp","./assets/lk-direct.worker-Cet2UQAH.js","./assets/marquetry-0m6_z0sm.webp","./assets/materials-CkURcvE0.webp","./assets/mixamo-worker-B5WGBwb5.js","./assets/occlusion-mFVrnokL.png","./assets/onsen-DBUr7pu7.wav","./assets/parquet-DplTu3Aq.webp","./assets/raid-BRZbT87K.wav","./assets/sansui-sJ9xpKYh.png","./assets/sauna-0-eb8R4t1s.wav","./assets/soil0-jxtfH0ql.ogg","./assets/soil1-4oqmNi6M.ogg","./assets/soil2-COQuhOiT.ogg","./assets/stone0-CiRnWEC3.ogg","./assets/stone1-S-kmRjdp.ogg","./assets/stone2-BOiDM_vF.ogg","./assets/summer-house-10-DZ9Mg34q.wav","./assets/summer-house-10-d1-77bkQ3z7.wav","./assets/summer-house-11-VbB_laHQ.wav","./assets/summer-house-11-d1-NjZfS730.wav","./assets/summer-house-13-CKqRO2OQ.wav","./assets/summer-house-13-d1-Ii4I3k9c.wav","./assets/summer-house-13-d2-BcZlrNCz.wav","./assets/summer-house-13-d3-DKGrJ5an.wav","./assets/summer-house-14-MeTwuLoe.wav","./assets/summer-house-14-d1-BKqWc1NL.wav","./assets/summer-house-15-DsSZiYff.wav","./assets/summer-house-15-d1-D_hxV0Wb.wav","./assets/summer-house-16-73ajM2OV.wav","./assets/summer-house-16-d1-dUBczPT3.wav","./assets/summer-house-16-d2-ShP7uiSo.wav","./assets/summer-house-16-d3-PTqGTk8M.wav","./assets/summer-house-20-CsDUlgc7.wav","./assets/summer-house-20-d1-gCjhSfAu.wav","./assets/summer-house-20-d10-BUZUChQV.wav","./assets/summer-house-20-d11-C6Mt876r.wav","./assets/summer-house-20-d12-DQ2e9e1Q.wav","./assets/summer-house-20-d13-XjCM6Wr8.wav","./assets/summer-house-20-d14-qXOctetl.wav","./assets/summer-house-20-d15-C8Pq9vNL.wav","./assets/summer-house-20-d2-VypYWSkH.wav","./assets/summer-house-20-d3-B-WEl2sC.wav","./assets/summer-house-20-d4-X815C4TE.wav","./assets/summer-house-20-d5-CGwz1ZDc.wav","./assets/summer-house-20-d6-qSgWsYsq.wav","./assets/summer-house-20-d7-BH0rbGTv.wav","./assets/summer-house-20-d8-CDe2Ixje.wav","./assets/summer-house-20-d9-Bpjkt-4c.wav","./assets/summer-house-3-CeSqZ6bi.wav","./assets/summer-house-3-d1-BVD72p7k.wav","./assets/summer-house-3-d10-BdrkLjZO.wav","./assets/summer-house-3-d11-WS5hvFcu.wav","./assets/summer-house-3-d12-Bg2eYJAh.wav","./assets/summer-house-3-d13-CjgZ-JB6.wav","./assets/summer-house-3-d14-DM2_aIcB.wav","./assets/summer-house-3-d15-B-tzJMm9.wav","./assets/summer-house-3-d2-CncOiHGp.wav","./assets/summer-house-3-d3-BrJ-wyBB.wav","./assets/summer-house-3-d4-B7z7ymbj.wav","./assets/summer-house-3-d5-DSa9DRvr.wav","./assets/summer-house-3-d6-CWezMqZU.wav","./assets/summer-house-3-d7-Dwrcjm-2.wav","./assets/summer-house-3-d8-CuyG9Q9k.wav","./assets/summer-house-3-d9-DEOEbxYT.wav","./assets/summer-house-4-OWbSIy2b.wav","./assets/summer-house-4-d1-D0hKPhZJ.wav","./assets/summer-house-4-d10-BzUxpqYO.wav","./assets/summer-house-4-d11-DGup8-ra.wav","./assets/summer-house-4-d12-CY6GRzs4.wav","./assets/summer-house-4-d13-WqF2yvJ8.wav","./assets/summer-house-4-d14-Dv7HB7UH.wav","./assets/summer-house-4-d15-Dp6MFqFi.wav","./assets/summer-house-4-d2-Dgkkq9Io.wav","./assets/summer-house-4-d3-D7KGPJv6.wav","./assets/summer-house-4-d4-Cb25tAcW.wav","./assets/summer-house-4-d5-CJlbkZiK.wav","./assets/summer-house-4-d6-B7kTF3uo.wav","./assets/summer-house-4-d7-DF33RxM8.wav","./assets/summer-house-4-d8-BfM_MuJM.wav","./assets/summer-house-4-d9-BXe5j__v.wav","./assets/summer-house-5-BhhTnu_2.wav","./assets/summer-house-5-d1-B1bv4FaV.wav","./assets/summer-house-D9l1vgcv.wav","./assets/surfaces-l19ju5_B.webp","./assets/tatami0-BQgYtcFJ.ogg","./assets/tatami1-CSNhEqON.ogg","./assets/tatami2-CbLx3m8Z.ogg","./assets/texture-worker-CBQIJoJk.js","./assets/tracking-worker-cxzFxgBs.js","./assets/valley-BzE48gzv.webp","./assets/volley-club-0-BsYwOoCU.wav","./assets/wood0-CPQbkfAt.ogg","./assets/wood1-C_1YHKs5.ogg","./assets/wood2-CTJxdUXP.ogg","./assets/workletProcessor-DpZiFKvr.js","./assets/worlds-0DU9ceXo.css"], './manifest.webmanifest', './icon-256.png', './icon-512.png']
// The avatar's big files (T-697: MediaPipe's wasm, the face model, the desk's keyboard and animations; vite.config.ts
// copies them in): not fetched on install, kept the first time they are used, and kept across builds (they rarely
// change; a new set comes with a new name here)
const ASSETS = 'dcneo-assets-1'
const ASSET_DIRS = ['mediapipe/', 'models/', 'anims/']

self.addEventListener('install', (e) => {
  // past the HTTP cache: an index.html a few minutes old would point at the last build's files
  // all of them or none (T-414): a file that can't be had leaves no half of a build, and the one before stays in use
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .catch((err) =>
        caches.delete(CACHE).then(() => {
          throw err
        })
      )
  )
})

// T-414: what the page says of the notifications (notify.ts): hide = only that something came, not who or what, as the
// phone's lock screen shows it to anyone. Kept in a cache of its own, as the badge: a push starts the worker afresh.
const NOTIFY = 'dcneo-notify'
const NOTIFY_KEY = './__notify'
const isHidden = () =>
  caches
    .open(NOTIFY)
    .then((c) => c.match(NOTIFY_KEY))
    .then((r) => (r ? r.text() : ''))
    .then((t) => t === 'hide')
    .catch(() => false)

// The number on the app's icon (T-1409, badge.ts): the page sends it whenever it changes and it is kept here (in a
// cache of its own, which survives new builds), so a DM push while the app is closed adds one to it.
const BADGE = 'dcneo-badge'
const BADGE_KEY = './__badge'

function readBadge() {
  return caches
    .open(BADGE)
    .then((c) => c.match(BADGE_KEY))
    .then((r) => (r ? r.text() : '0'))
    .then((t) => Math.max(0, parseInt(t, 10) || 0))
    .catch(() => 0)
}

function keepBadge(n) {
  return caches
    .open(BADGE)
    .then((c) => c.put(BADGE_KEY, new Response(String(n))))
    .catch(() => {})
}

/** one more unread DM while the app isn't on screen: the icon's number goes up (where there are icon numbers) */
function badgeUp() {
  if (typeof self.navigator.setAppBadge !== 'function') return Promise.resolve()
  return readBadge().then((n) =>
    keepBadge(n + 1).then(() => self.navigator.setAppBadge(n + 1).catch(() => {}))
  )
}

// The conversation (a DM, or a server's chat, T-414) open on screen now (T-1408, notify.ts followDmOnScreen): the page sends it when it changes, so a
// push for it is not left as a notification. Kept only while the worker runs; lost, a push is shown as usual.
let dmOnScreen = null

// The newest message seen in each DM (T-625, notify.ts tellDmViewed): a push for it can come after it was read. Only its
// id, in a cache of its own as the badge.
const VIEWED = 'dcneo-dm-viewed'
const viewedKey = (serverId) => './__viewed/' + encodeURIComponent(serverId)

function isViewed(serverId, messageId) {
  if (!serverId || !messageId) return Promise.resolve(false)
  return caches
    .open(VIEWED)
    .then((c) => c.match(viewedKey(serverId)))
    .then((r) => (r ? r.text() : ''))
    .then((id) => id === messageId)
    .catch(() => false)
}

self.addEventListener('message', (e) => {
  if (e.data === 'skip-waiting') self.skipWaiting()
  if (e.data && e.data.type === 'dm-viewed' && typeof e.data.serverId === 'string' && typeof e.data.messageId === 'string')
    e.waitUntil(
      caches
        .open(VIEWED)
        .then((c) => c.put(viewedKey(e.data.serverId), new Response(e.data.messageId)))
        .catch(() => {})
    )
  if (e.data && e.data.type === 'badge' && typeof e.data.n === 'number') e.waitUntil(keepBadge(Math.max(0, e.data.n)))
  if (e.data && e.data.type === 'notify-hide')
    e.waitUntil(
      caches
        .open(NOTIFY)
        .then((c) => c.put(NOTIFY_KEY, new Response(e.data.on ? 'hide' : 'show')))
        .catch(() => {})
    )
  if (e.data && e.data.type === 'dm-on-screen') dmOnScreen = typeof e.data.serverId === 'string' ? e.data.serverId : null
})

// a DM notification (T-944, notify.ts) is tapped: the app comes to the front and opens that DM. When the app is open
// it is told so (open-dm, or open-dm-server); when it isn't, it opens at #dm=<otherId> (or #dmsv=<serverId>, for a push
// from dm-push, T-971, which knows only the conversation), which the page reads at start-up.
self.addEventListener('notificationclick', (e) => {
  e.notification.close()
  const data = e.notification.data || {}
  const otherId = data.otherId
  const serverId = data.serverId
  // a mention (T-414) is in a server, not a DM
  const sv = data.kind === 'mention'
  const hash = otherId ? '#dm=' + encodeURIComponent(otherId) : serverId ? (sv ? '#sv=' : '#dmsv=') + encodeURIComponent(serverId) : ''
  const msg = otherId ? { type: 'open-dm', otherId } : serverId ? { type: sv ? 'open-server' : 'open-dm-server', serverId } : null
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      const win = list.find((c) => c.url.startsWith(self.registration.scope))
      if (!win) return self.clients.openWindow(self.registration.scope + hash)
      const shown = win.focus ? win.focus() : Promise.resolve(win)
      return shown.then((c) => (msg ? (c || win).postMessage(msg) : undefined))
    })
  )
})

// a Web Push from dm-push (T-971): a DM came in. Every push shows a notification, even while the app is on screen
// (T-1408): iOS takes the push subscription back from an app whose pushes show nothing, and then no DM notice comes
// while the app is closed. So, with the app on screen:
// - that conversation is open: the notification is shown silently and closed at once (nothing is left);
// - notify.ts has already shown this message (same tag, same messageId): it is shown again silently in its place, so
//   it is still one notification and makes no second sound (notify.ts, coming second, skips it the same way).
// A DM already seen here (T-625) goes the first way too, on screen or not.
// With the app not on screen it is a notification as notify.ts makes them, and the icon's number goes up by one
// (T-1409; the page sets the right number again when it comes back).
self.addEventListener('push', (e) => {
  let d = {}
  try {
    d = (e.data ? e.data.json() : {}) || {}
  } catch {
    d = {}
  }
  const serverId = typeof d.server_id === 'string' ? d.server_id : undefined
  const messageId = typeof d.message_id === 'string' ? d.message_id : undefined
  // what it is of (T-414): a DM (also what an older dm-push sends), a mention in a server, a call
  const kind = d.kind === 'mention' || d.kind === 'call' ? d.kind : 'dm'
  const tag = (kind === 'mention' ? 'sv-' : kind === 'call' ? 'call-' : 'dm-') + (serverId || '')
  const plain = { dm: 'メッセージが届きました', mention: 'あなたへの発言があります', call: '通話の呼び出しです' }[kind]
  e.waitUntil(
    Promise.all([self.clients.matchAll({ type: 'window', includeUncontrolled: true }), isHidden(), kind === 'dm' && isViewed(serverId, messageId)]).then(([list, hidden, viewed]) => {
      const title = hidden ? 'DesktopChat Neo' : d.title || 'DM'
      // a ring that reached a sleeping phone late has stopped by now: said so, not as one to answer
      const late = kind === 'call' && typeof d.at === 'number' && Date.now() - d.at > 60000
      const opts = {
        body: late ? '通話の呼び出しがありました' : hidden ? plain : kind === 'call' ? '通話の呼び出しです。パソコンのアプリで出られます' : d.body || '',
        tag,
        data: { serverId, messageId, kind },
        icon: './icon-256.png',
        badge: './icon-256.png',
      }
      const onScreen = list.some((c) => c.visibilityState === 'visible')
      // a call isn't something unread: the number stays
      if (!onScreen && !viewed) return Promise.all([self.registration.showNotification(title, opts), kind === 'call' ? undefined : badgeUp()])
      if (viewed || (kind !== 'call' && serverId && dmOnScreen === serverId)) {
        // one already seen: under a tag of its own, so a newer message's notification isn't closed with it
        const gone = viewed ? tag + '-viewed' : tag
        return self.registration
          .showNotification(title, { ...opts, tag: gone, silent: true })
          .then(() => self.registration.getNotifications({ tag: gone }))
          .then((ns) => ns.forEach((n) => n.close()))
          .catch(() => {})
      }
      return self.registration
        .getNotifications({ tag })
        .catch(() => [])
        .then((ns) => {
          const shown = messageId ? ns.find((n) => n.data && n.data.messageId === messageId) : undefined
          if (!shown) return self.registration.showNotification(title, opts)
          // the page's one knows who wrote it (otherId, for opening the DM): it is kept as it was
          return self.registration.showNotification(shown.title, { ...opts, body: shown.body, data: shown.data, silent: true })
        })
    })
  )
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => {
        // the build before this one is kept (T-414): another tab may still run it, and asks for its own pieces later on
        // (they are gone from the site by then). Their names are by content, so old and new never mix.
        const before = keys.filter((k) => k.startsWith('dcneo-mobile-') && k !== CACHE).slice(0, -1)
        return Promise.all([...before, ...keys.filter((k) => k.startsWith('dcneo-assets-') && k !== ASSETS)].map((k) => caches.delete(k)))
      })
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return
  // The invite guide is a separate document, outside the app shell.
  if (new URL(req.url).pathname === new URL('join.html', self.registration.scope).pathname) return
  if (req.mode === 'navigate') {
    e.respondWith(
      caches
        .match(self.registration.scope, { cacheName: CACHE })
        .then((hit) => hit || fetch(req))
        .catch(() => new Response(OFFLINE, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }))
    )
    return
  }
  const path = req.url.slice(self.registration.scope.length)
  if (ASSET_DIRS.some((d) => path.startsWith(d))) {
    e.respondWith(
      caches.open(ASSETS).then((c) =>
        c.match(req).then(
          (hit) =>
            hit ||
            fetch(req).then((res) => {
              if (res.ok) void c.put(req, res.clone()).catch(() => {})
              return res
            })
        )
      )
    )
    return
  }
  // this build's, then the build before's (a tab still running it), then the site
  e.respondWith(caches.match(req, { cacheName: CACHE }).then((hit) => hit || (path.startsWith('assets/') ? caches.match(req) : undefined) || fetch(req)).then((r) => r || fetch(req)))
})

// the app's own page isn't kept (the browser cleared it) and there is no connection: said, not the browser's error
const OFFLINE =
  '<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>DesktopChat Neo</title>' +
  '<body style="margin:0;min-height:100vh;display:grid;place-content:center;gap:16px;padding:24px;box-sizing:border-box;text-align:center;font:16px/1.7 system-ui,sans-serif;background:#24212f;color:#f3f0ff">' +
  '<div>インターネットにつながっていないため、開けませんでした。<br>つながったら、もう一度開いてください。</div>' +
  '<button onclick="location.reload()" style="justify-self:center;padding:12px 24px;border:0;border-radius:12px;background:#8f7cff;color:#fff;font:inherit;font-weight:700">もう一度開く</button>'
