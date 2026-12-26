/* GitHub 에 물어보지 못할 때(오프라인, 조회 한도 초과) 쓰는 최신 판 정보.
   평소에는 app.js 가 이 저장소의 Releases 에서 최신 판을 읽어 오므로, 새 판을 올릴 때마다 고치지 않아도 됩니다. */
window.FALLBACK_RELEASES = [{
  tag_name: "v1.0.72",
  published_at: "2026-12-26T11:45:37Z",
  assets: [
    { name: "sanguo-gunungrok-1.0.72-windows.zip", size: 782395978, digest: "sha256:973f077bf6e324b8b4731681958bb1a5f937c9b2be4a7b4dbd4365cb23e9dc91" },
    { name: "sanguo-gunungrok-1.0.72-android.apk", size: 845943967, digest: "sha256:fd7f27ab75fe21453d3837fcf2a40b6acce6bdd638b983ada03021b6c9d1eb95" }
  ],
  body: "## 바뀐 점\n\n- 제갈량의 무장 각성 특기를 「심모」에서 「지리」로 바꿨습니다. 학우선★ 의 각성 특기도 「심모」라 둘 다 각성하면 하나가 헛되던 것을 고친 것입니다.\n- 이제 각성한 제갈량은 지형을 가리지 않고 책략을 쓸 수 있고, 학우선★ 을 들면 「심모」도 함께 켜집니다. 비가 올 때 화계를 쓸 수 없는 것은 그대로입니다.\n- 이미 각성한 제갈량이 있는 세이브에도 바로 적용됩니다.\n"
}];
