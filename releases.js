/* GitHub 에 물어보지 못할 때(오프라인, 조회 한도 초과) 쓰는 최신 판 정보.
   평소에는 app.js 가 이 저장소의 Releases 에서 최신 판을 읽어 오므로, 새 판을 올릴 때마다 고치지 않아도 됩니다. */
window.FALLBACK_RELEASES = [{
  tag_name: "v1.0.75",
  published_at: "2026-12-28T13:58:12Z",
  assets: [
    { name: "sanguo-gunungrok-1.0.75-windows.zip", size: 782875847, digest: "sha256:35f4200885beb0a1ebf90bb799360ef9dbe8328d1ecbd579f717fbf60e69dc92" },
    { name: "sanguo-gunungrok-1.0.75-android.apk", size: 845964017, digest: "sha256:0ae6ca072233166a1929ada955a0d7c6d35bde326c1176dbd3b31d0084d4f431" }
  ],
  body: "## 바뀐 점\n\n**장수 특성 맞추기 보완**\n\n- 하던 세이브에서 특기를 하나라도 직접 바꾼 장수는, 1.0.74에서 나머지 특기가 예전 값으로 남았습니다. 이제 직접 바꾼 특기는 그대로 두고 나머지 칸만 새 특기로 맞춥니다.\n- 해당 장수: 무제전 관우, 손견전 손상향 · 대교 · 소교, 원소전 전위 · 신비.\n- 1.0.74에서 이미 불러온 세이브도 새 판에서 불러오면 한 번 맞춰집니다. 그 뒤에 바꾼 특기는 건드리지 않습니다.\n"
}];
